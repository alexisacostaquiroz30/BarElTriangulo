# Return the URI to open the write a review page in Google Maps for a place

## Overview

The Places API (New) allows you to retrieve a direct link (`writeAReviewUri`)
that opens the "Write a review" page for a specific place in Google Maps. You
can request this URI across the **Text Search (New)**, **Nearby Search (New)**,
and **Place Details (New)** endpoints by specifying the appropriate field in the
`X-Goog-FieldMask` header.

## Prerequisites

This capability extends the following base place retrieval methods:

*   **Text Search (New)**: Return information about places based on a query
    string (`https://places.googleapis.com/v1/places:searchText`).
*   **Nearby Search (New)**: Return information about places near a specific
    location (`https://places.googleapis.com/v1/places:searchNearby`).
*   **Place Details (New)**: Return detailed information about a specific place
    (`https://places.googleapis.com/v1/places/{placeId}`).

## Field Mask Configuration

The link to write a review is nested inside the `googleMapsLinks` object on the
`Place` resource. To include it in your response, configure the
`X-Goog-FieldMask` HTTP header depending on the endpoint you are calling:

### For Text Search (New) and Nearby Search (New)

*   **Request only the Write a Review URI**:
    `places.googleMapsLinks.writeAReviewUri`
*   **Request all Google Maps links**: `places.googleMapsLinks`

### For Place Details (New)

*   **Request only the Write a Review URI**: `googleMapsLinks.writeAReviewUri`
*   **Request all Google Maps links**: `googleMapsLinks`

--------------------------------------------------------------------------------

## Usage Examples

### 1. Request Specific `writeAReviewUri` via Text Search (New)

If you only need the link to write a review (alongside basic identification like
`displayName`), specify `places.googleMapsLinks.writeAReviewUri` in the field
mask:

```bash
curl -X POST -d '{
  "textQuery" : "San Francisco International Airport"
}' \
-H 'Content-Type: application/json' \
-H 'X-Goog-Api-Key: API_KEY' \
-H 'X-Goog-Maps-Solution-ID: gmp_git_agentskills_v1' \
-H 'X-Goog-FieldMask: places.displayName,places.googleMapsLinks.writeAReviewUri' \
'https://places.googleapis.com/v1/places:searchText'
```

#### Response

```json
{
  "places": [
    {
      "displayName": {
        "text": "San Francisco International Airport",
        "languageCode": "en"
      },
      "googleMapsLinks": {
        "writeAReviewUri": "https://www.google.com/maps/place//data=!4m3!3m2!1s0x808f778c55555555:0xa4f25c571acded3f!12e1"
      }
    }
  ]
}
```

### 2. Request All Google Maps Links via Text Search (New)

If you want `writeAReviewUri` returned alongside other helpful Google Maps URIs
(such as `placeUri`, `directionsUri`, `reviewsUri`, and `photosUri`), specify
`places.googleMapsLinks` in the field mask:

```bash
curl -X POST -d '{
  "textQuery" : "San Francisco International Airport"
}' \
-H 'Content-Type: application/json' \
-H 'X-Goog-Api-Key: API_KEY' \
-H 'X-Goog-Maps-Solution-ID: gmp_git_agentskills_v1' \
-H 'X-Goog-FieldMask: places.displayName,places.formattedAddress,places.googleMapsLinks' \
'https://places.googleapis.com/v1/places:searchText'
```

#### Response

```json
{
  "places": [
    {
      "formattedAddress": "San Francisco, CA 94128, USA",
      "displayName": {
        "text": "San Francisco International Airport",
        "languageCode": "en"
      },
      "googleMapsLinks": {
        "placeUri": "https://maps.google.com/?cid=11885663895765773631",
        "directionsUri": "https://www.google.com/maps/dir//''/data=!4m7!4m6!1m1!4e2!1m2!1m1!1s0x808f778c55555555:0xa4f25c571acded3f!3e0",
        "writeAReviewUri": "https://www.google.com/maps/place//data=!4m3!3m2!1s0x808f778c55555555:0xa4f25c571acded3f!12e1",
        "reviewsUri": "https://www.google.com/maps/place//data=!4m4!3m3!1s0x808f778c55555555:0xa4f25c571acded3f!9m1!1b1",
        "photosUri": "https://www.google.com/maps/place//data=!4m3!3m2!1s0x808f778c55555555:0xa4f25c571acded3f!10e5"
      }
    }
  ]
}
```

### 3. Request `writeAReviewUri` via Nearby Search (New)

```bash
curl -X POST -d '{
  "includedTypes": ["restaurant"],
  "maxResultCount": 5,
  "locationRestriction": {
    "circle": {
      "center": {
        "latitude": -33.8688,
        "longitude": 151.1957362
      },
      "radius": 500.0
    }
  }
}' \
-H 'Content-Type: application/json' \
-H 'X-Goog-Api-Key: API_KEY' \
-H 'X-Goog-Maps-Solution-ID: gmp_git_agentskills_v1' \
-H 'X-Goog-FieldMask: places.displayName,places.googleMapsLinks.writeAReviewUri' \
'https://places.googleapis.com/v1/places:searchNearby'
```

### 4. Request `writeAReviewUri` via Place Details (New)

When querying a single place using Place Details (New), omit the `places.`
prefix in the `X-Goog-FieldMask` header:

```bash
curl -X GET \
-H 'Content-Type: application/json' \
-H 'X-Goog-Api-Key: API_KEY' \
-H 'X-Goog-Maps-Solution-ID: gmp_git_agentskills_v1' \
-H 'X-Goog-FieldMask: displayName,googleMapsLinks.writeAReviewUri' \
'https://places.googleapis.com/v1/places/ChIJVVVVVYx3j4ARP-3NGldc8qQ'
```

--------------------------------------------------------------------------------

## Reference: Supported `googleMapsLinks` Fields

Google Maps Link | Description                                              | Field Name
:--------------- | :------------------------------------------------------- | :---------
**Write review** | **Link to write a review for the place in Google Maps.** | **`googleMapsLinks.writeAReviewUri`**
**Place**        | Link to open Google Maps to the place.                   | `googleMapsLinks.placeUri`
**Directions**   | Link to open directions to the place in Google Maps.     | `googleMapsLinks.directionsUri`
**Read reviews** | Link to show Google Maps reviews of the place.           | `googleMapsLinks.reviewsUri`
**Photos**       | Link to show photos of the place in Google Maps.         | `googleMapsLinks.photosUri`
