import { useState, useEffect } from "react";

export default function SydneyDateTime() {
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setDateTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const sydneyDateFormatter = new Intl.DateTimeFormat('en-AU', {
        timeZone: 'Australia/Sydney',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const sydneyTimeFormatter = new Intl.DateTimeFormat('en-AU', {
        timeZone: 'Australia/Sydney',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });

    const formattedDate = sydneyDateFormatter.format(dateTime);
    const formattedTime = sydneyTimeFormatter.format(dateTime);

    return (
        <div className= "clock" >
        { formattedDate } < br />
        { formattedTime } (Sydney)
            </div>
  );
}