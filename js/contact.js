// ===== CONTACT PAGE =====
$(document).ready(function () {

  // Character counter
  $('#cfMessage').on('input', function () {
    const len = $(this).val().length;
    const max = 500;
    $('#charCounter').text(len + ' / ' + max);
    if (len > max) {
      $(this).val($(this).val().substring(0, max));
      $('#charCounter').css('color', '#e74c3c');
    } else {
      $('#charCounter').css('color', '');
    }
  });

  // Real-time inline validation
  $('#cfName, #cfEmail, #cfSubject, #cfMessage').on('blur', function () {
    validateField($(this));
  });

  function validateField($field) {
    const val = $field.val().trim();
    if ($field.attr('type') === 'email') {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      $field.toggleClass('is-invalid', !ok).toggleClass('is-valid', ok);
      return ok;
    }
    const ok = val.length > 0;
    $field.toggleClass('is-invalid', !ok).toggleClass('is-valid', ok);
    return ok;
  }

  // Form submit
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    let valid = true;
    valid = validateField($('#cfName')) && valid;
    valid = validateField($('#cfEmail')) && valid;
    valid = validateField($('#cfSubject')) && valid;
    valid = validateField($('#cfMessage')) && valid;

    if (!$('#cfConsent').is(':checked')) {
      $('#cfConsent').addClass('is-invalid');
      valid = false;
    } else {
      $('#cfConsent').removeClass('is-invalid');
    }

    if (!valid) {
      $('#cfError').slideDown();
      setTimeout(() => $('#cfError').slideUp(), 4000);
      return;
    }

    // Simulate submit
    $('#cfError').hide();
    $('#cfBtnText').text('Sending…');
    $('#cfBtnSpinner').show();
    $('#cfSubmit').prop('disabled', true);

    setTimeout(() => {
      $('#cfBtnText').text('Send Message');
      $('#cfBtnSpinner').hide();
      $('#cfSubmit').prop('disabled', false);
      $('#contactForm')[0].reset();
      $('.is-valid').removeClass('is-valid');
      $('#charCounter').text('0 / 500');
      $('#cfSuccess').slideDown();
      setTimeout(() => $('#cfSuccess').slideUp(), 6000);
    }, 1500);
  });

  // jQuery slide-in for contact info items
  $('.ci-item').each(function (i) {
    $(this).css({ opacity: 0, marginLeft: '-20px' });
    setTimeout(() => {
      $(this).css({ transition: 'opacity 0.5s ease, margin-left 0.5s ease', opacity: 1, marginLeft: '0' });
    }, 150 * i);
  });
});
