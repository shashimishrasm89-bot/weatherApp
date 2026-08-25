function convertOffsetSecondsToTimezone(offsetSeconds) {
    // Convert the timezone offset to a timezone string.
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    // Return the timezone string.
    return timezone;
  }

  export default  convertOffsetSecondsToTimezone;