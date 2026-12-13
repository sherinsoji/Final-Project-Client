
import { useState, useEffect } from "react";
import axios from "axios";

const Location = () => {

    const [ip, setIp] = useState(null);
    const [geoData, setGeoData] = useState(null);

    // Fetch IP address
    const fetchIpAddress = async () => {
        try {
            const response = await axios.get(
                "https://api.ipify.org?format=json"
            );

            setIp(response.data.ip);

        } catch (error) {
            console.error("Error fetching IP address:", error.message);
        }
    };

    // Fetch geolocation data based on IP
    const getGeoLocationData = async () => {

        if (!ip) return;

        try {
            const response = await axios.get(
                `https://geo.ipify.org/api/v2/country,city?apiKey=at_s5w98th5O32HKmsD0fLoVxv5yjh4v&ipAddress=${ip}`
            );

            setGeoData(response.data);

            console.log("GeoLocation Data:", response.data);

        } catch (error) {
            console.error(
                "Error fetching geolocation data:",
                error.response?.data || error.message
            );
        }
    };

    // Fetch IP when component loads
    useEffect(() => {
        fetchIpAddress();
    }, []);

    // Fetch geolocation when IP is available
    useEffect(() => {
        if (ip) {
            getGeoLocationData();
        }
    }, [ip]);

    return (
        <div>

            {ip ? (
                <h5>IP Address - {ip}</h5>
            ) : (
                <p>Loading IP address...</p>
            )}

            {geoData ? (
                <p>
                    Country - {geoData.location.country}
                    <br />

                    City - {geoData.location.city}
                    <br />

                    Region - {geoData.location.region}
                    <br />

                    Latitude - {geoData.location.lat}
                    <br />

                    Longitude - {geoData.location.lng}
                </p>
            ) : (
                <p>Loading Geolocation Data...</p>
            )}

        </div>
    );
};

export default Location;
