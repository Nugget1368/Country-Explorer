import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export const fetchRegion = createAsyncThunk(
    "region/fetchRegion",
    async (region) => {
        try {
            //Före: `${apiUrl}/region/${region}?fields=name,flag`
            const response = await fetch(
                `${API_URL}/region/${region}?response_fields=names.common,flag.description,flag.url_png,flag.emoji`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${API_KEY}`
                    }
                }
            );
            return response.json();
        } catch (e) {
            console.error("Error fetching Region:", e);
            return [];
        }
    }
);

///TODO: Kan uppstå error här.
/// Skicka request som följande: https://api.restcountries.com/countries/v5/names.common/sweden?response_fields=names.common,capitals,flag,currencies,population,region,links.google_maps
export const fetchCountry = createAsyncThunk(
    "country/fetchCountry",
    async (country) => {
        try {
            const response = await fetch(
                `${API_URL}/names.common/${country}?response_fields=names.common,capitals.name,currencies,flag.description,flag.url_png,flag.emoji,population,region,links.google_maps`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${API_KEY}`
                    }
                }
            );
            return response.json();
        } catch {
            return null;
        }
    }
);

const regionSlice = createSlice({
    name: "region",
    initialState: {
        countries: [],
        country: null,
        status: "idle",
        error: null,
        regions: ["europe", "africa", "asia", "america", "oceania"]
    },
    reducers: {
        setSelectedRegion: (state, action) => {
            state.region = action.payload;
        },
        setCountries: (state, action) => {
            state.status = "loading";
            state.countries = action.payload;
            state.status = "succeeded";
        },
        setCountry: (state, action) => {
            state.status = "loading";
            action.payload ? state.country = action.payload : state.country = state.countries[Math.floor(Math.random() * state.countries.length)];
            state.status = "succeeded";
        },
        removeCountry: (state, action) => {
            state.countries = state.countries.filter(country => country.names.common !== action.payload);
        },
        resetCountry: (state) => {
            state.country = null;
        },
        resetStates: (state) => {
            state.countries = [];
            state.country = null;
            state.status = "idle";
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRegion.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchRegion.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.countries = action.payload.data.objects;
            })
            .addCase(fetchRegion.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(fetchCountry.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchCountry.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.country = action.payload.data.objects[0];
            })
            .addCase(fetchCountry.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            });
    },
});

export const {
    setCountries,
    setCountry,
    removeCountry,
    resetStates,
    resetCountry } = regionSlice.actions
export default regionSlice.reducer;