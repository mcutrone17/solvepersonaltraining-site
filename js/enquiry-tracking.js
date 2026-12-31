/* Enquiry tracking for Google Analytics 4 (G-8VGTHFC7DD). Added 31 Dec 2026.

   The Google tag in each page's <head> already counts page views. This file
   adds an event each time someone gets in touch, so GA4 can show which
   searches and pages bring enquiries:

     generate_lead       the enquiry form on /contact was sent successfully
                         (fired from solveSubmit, or on /thanks?sent=1 when the
                         form falls back to a normal, non-AJAX submit)
     click_to_call       a tap on any phone link (tel:)
     click_email         a tap on any email link (mailto:)
     get_directions      a tap on a Google Maps link to the studio
     click_reviews       a tap on a "read our Google reviews" link
     click_book_consult  a tap on a link to the contact page (Book a consult)

   Clicks carry link_location (header, mobile_bar, footer or page); GA4 adds
   the page itself. No names, phone numbers or emails are ever sent.
   To count these as conversions, mark generate_lead and click_to_call as key
   events in GA4: Admin > Data display > Key events.

   Note: GA4's built-in form_submit event (enhanced measurement) is already a
   key event. It fires on every press of Submit, even when the send fails.
   generate_lead only fires once FormSubmit confirms the enquiry arrived. */
(function () {
  'use strict';
  if (typeof window.gtag !== 'function') return;

  function send(name, params) {
    var p = { transport_type: 'beacon' };
    for (var k in params) if (Object.prototype.hasOwnProperty.call(params, k)) p[k] = params[k];
    window.gtag('event', name, p);
  }

  function linkLocation(el) {
    if (!el.closest) return 'page';
    if (el.closest('.mobile-cta')) return 'mobile_bar';
    if (el.closest('.site-header')) return 'header';
    if (el.closest('.site-footer')) return 'footer';
    return 'page';
  }

  function linkText(a) {
    var t = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim();
    return t.slice(0, 100);
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var params = { link_location: linkLocation(a), link_text: linkText(a) };

    if (/^tel:/i.test(href)) {
      send('click_to_call', params);
    } else if (/^mailto:/i.test(href)) {
      send('click_email', params);
    } else if (/^https?:\/\/(www\.)?(maps\.google\.|google\.[a-z.]+\/maps)/i.test(href)) {
      send(href.indexOf('#lrd') > -1 ? 'click_reviews' : 'get_directions', params);
    } else if (/^(\/|https?:\/\/(www\.)?solvepersonaltraining\.com\.au\/)?contact(\.html)?([?#].*)?$/i.test(href)
               && !/^\/?contact(\.html)?$/.test(location.pathname.replace(/\/$/, '') || '/')) {
      send('click_book_consult', params);
    }
  }, true);

  /* Called by the contact form once FormSubmit confirms the enquiry was sent. */
  window.solveTrackLead = function (form, method) {
    var fmt = form && form.elements && form.elements.format;
    send('generate_lead', {
      form_name: (form && form.getAttribute('name')) || 'enquiry',
      service_interest: fmt ? String(fmt.value).slice(0, 100) : '',
      lead_method: method || 'form'
    });
  };

  /* Fallback path: the form posted normally and FormSubmit sent the visitor to
     /thanks?sent=1. Count it once, then tidy the address so a reload or a
     shared link doesn't count it again. */
  if (/^\/thanks(\.html)?\/?$/.test(location.pathname) && /[?&]sent=1\b/.test(location.search)) {
    send('generate_lead', { form_name: 'enquiry', lead_method: 'form_fallback' });
    if (window.history && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.hash);
    }
  }
})();
