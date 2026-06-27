<template>
    <div class="site-wrapper flex md:flex-row gap-5 p-3 flex-col">
        <Nav />
        <div class="py-20 px-30">
            <section id="getQuotas" class="flex flex-col gap-10 h-200 py-10">
                <div>
                    <label class="text-cyan-600 text-3xl font-semibold">I am a...</label>
                    <select
                        class="p-2 ml-2 text-blue-400 font-semibold"
                        id="customerRole"
                        v-on:change="handleOnChange"
                    >
                        <option value="driver">Driver</option>
                        <option value="customer">Customer</option>
                    </select>
                </div>
                <div v-if="customerRole === 'driver'">
                    <h1 class="text-white text-5xl font-bold w-200 md:text-cyan-800">
                        Explore best cargo orders
                    </h1>
                    <form class="flex flex-col gap-6 w-200 mt-10">
                        <div class="flex flex-row gap-2">
                            <div class="w-[50%]">
                                <select
                                    class="p-2 text-blue-400 font-semibold"
                                    id="label"
                                    v-bind:value="startCountry"
                                    v-on:change="(e) => handleOnChangeCountry(e)"
                                >
                                    <option v-bind:value="'pl'">Start country</option>
                                    <option v-for="countryOpt in availableCountryOptions" v-bind:value="countryOpt.value">
                                        {{ countryOpt.label }}
                                    </option>
                                </select>
                                <select
                                    class="p-2 text-blue-400 font-semibold"
                                    id="label"
                                    v-bind:value="endCountry"
                                    v-on:change="(e) => handleOnChangeCountry(e, false)"
                                >
                                    <option v-bind:value="'ua'">End country</option>
                                    <option v-for="countryOpt in availableCountryOptions" v-bind:value="countryOpt.value">
                                        {{ countryOpt.label }}
                                    </option>
                                </select>
                            </div>
                            <div class="w-[50%]">
                               <select
                                    class="p-2 text-blue-400 font-semibold"
                                    id="label"
                                    v-bind:value="startCity"
                                    v-on:change="(e) => handleOnChangeCity(e)"
                                >
                                    <option v-bind:value="startCity">Start city</option>
                                    <option v-for="startDestination in citiesForStartCountry" v-bind:value="startDestination.name">
                                       {{ startDestination.name  }}
                                    </option>
                                </select>
                                <select
                                    class="p-2 text-blue-400 font-semibold"
                                    id="label"
                                    v-bind:value="endCity"
                                    v-on:change="(e) => handleOnChangeCity(e, false)"
                                >
                                    <option v-bind:value="endCity">End city</option>
                                    <option v-for="startDestination in citiesForEndCountry" v-bind:value="startDestination.name">
                                       {{ startDestination.name  }}
                                    </option>
                                </select>
                            </div>
                        </div>
                        <div class="flex flex-row gap-5">
                            <div class="w-[33%]">
                                <select
                                    class="p-2 text-blue-400 font-semibold"
                                    id="label"
                                    v-bind:value="serviceType"
                                    v-on:change="(e) => handleOnChangeCity(e, false)"
                                >
                                    <option v-for="service in availableServiceTypeOptions" :key="service.value" v-bind:value="service.value">
                                        {{ service.label }}
                                    </option>
                                </select>
                            </div>
                            <div class="w-[33%]">
                                <input
                                    name="minPayout"
                                    id="minPayout"
                                    class="w-[100%] p-4 bg-gray-100 hover:bg-gray-300 rounded-3xl w-50 text-sm text-cyan-800 hover:text-blue-400 border-1 border-solid border-cyan-600"
                                    placeholder="Minimum driver payout"
                                    type="number"
                                />
                            </div>
                        </div>
                            <button
                                class="bg-blue-400 hover:bg-blue-700 text-white p-4 w-40 rounded-3xl uppercase text-xs cursor-pointer font-bold flex flex-row gap-4 items-center justify-center"
                                v-on:click="handleQuotesSearch"
                                type="button"
                                v-bind:disabled="quotasLoading"
                            >
                                <span>Get matches</span>
                                <div role="status" v-if="quotasLoading">
                                    <svg aria-hidden="true" class="w-5 h-5 text-neutral-tertiary animate-spin fill-red" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                                    </svg>
                                    <span class="sr-only">Loading...</span>
                                </div>
                                <div v-else-if="quotasListData.length > 0">
                                    <QuotasList :quotas="quotasListData" :quotasLoading="quotasLoading" />
                                </div>
                            </button>
                    </form>
                </div>
                <div v-else>
                    <div class="p-5 bg-gray-200 w-200">
                        <p class="text-lg">Go to our app to create new order to start receive drivers applications</p>
                    </div>
                </div>
                <!-- <div class="flex flex-row gap-4">
                    <button
                        @click="handleGetPriceAPIPage"
                        class="bg-blue-500 hover:bg-blue-700 text-white p-3 min-w-30 rounded-3xl uppercase text-xs cursor-pointer font-bold"
                    >Price API</button>
                    <button
                        @click="handleMissingFeatures"
                        class="bg-blue-500 hover:bg-blue-700 text-white p-3 min-w-30 rounded-3xl uppercase text-xs cursor-pointer font-bold"
                    >Get an app</button>
                </div> -->
            </section>
            <section id="howDoWeWork" class="flex flex-col gap-5">
                <div class="flex flex-col gap-5 bg-gray-200 p-6">
                    <h1 class="text-cyan-800 text-5xl font-bold w-200">How do we work</h1>
                    <p class="text-xl text-gray-600 w-200">
                        SpeedCargo makes tricky deliveries simple.
                        Finding a driver for your parcel or items as easy as been ever.
                        All you have to do is list your items and choose one of thousands of verified transport companies.
                        And your item would be ready to go.
                    </p>
                </div>
                <div class="flex sm:flex-row flex-col gap-5 pr-10">
                    <div class="flex flex-col gap-5 bg-gray-200 p-10 w-33/100">
                        <h3 class="text-xl text-cyan-800">List your item for 0 fee</h3>
                        <p class="pr-2 text-gray-500">Describe your shipment and list it for free. It will only take you a couple of minutes.</p>
                        <img src="" />
                    </div>
                    <div class="flex flex-col gap-5 bg-gray-200 p-10 w-33/100">
                        <h3 class="text-xl text-cyan-800">Waiting for shipment proposals to come and choose one</h3>
                        <p class="pr-2 text-gray-500">Waiting for a shipment proposals to come, verify it's quotas, and choose the onces captured your attention.</p>
                        <img src="" />
                    </div>
                    <div class="flex flex-col gap-5 bg-gray-200 p-10 w-33/100">
                        <h3 class="text-xl text-cyan-800">Accept right quote</h3>
                        <p class="pr-2 text-gray-500">Accept the right and most affordable quota - and it's done, your shipment will be on the way!</p>
                        <img src="" />
                    </div>
                </div>
            </section>
            <section id="uniqueFeatures" class="flex flex-col gap-5 mt-10 bg-gray-200 p-6">
                <h2 class="text-cyan-800 text-5xl font-bold w-200">Our features</h2> 
                <div class="flex sm:flex-row flex-col gap-5 pr-10">
                     <div class="flex flex-row gap-5">
                        <div class="flex flex-col gap-5 bg-gray-200 p-10 w-33/100">
                            <h3 class="text-xl text-cyan-800">Price prediction API per subscription</h3>
                            <p class="text-gray-500">Get price predictions for items and routes. Would be useful in order to know average prices.</p> 
                        </div>
                        <div class="flex flex-col gap-5 bg-gray-200 p-10 w-33/100">
                            <h3 class="text-xl text-cyan-800">Driver verification API per subscription</h3>
                            <p class="text-gray-500">Verify drivers by search for it's company name.</p>
                        </div>
                         <div class="flex flex-col gap-5 bg-gray-200 p-10 w-33/100">
                            <h3 class="text-xl text-cyan-800">Driver verification API per subscription</h3>
                            <p class="text-gray-500">Verify drivers by search for it's company name.</p>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col gap-6 mt-10">
                    <h2 class="text-cyan-800 text-5xl font-bold w-200">Refund policy</h2>
                    <p class="text-cyan-700 text-2xl">We provide strong refund policy and incident resolutions.</p>
                </div>
            </section>
        </div>
    </div>
</template>
<script setup>
    import { onMounted, ref } from 'vue';
    import { useRouter } from 'vue-router';
    import Nav from '../components/Nav.vue';
import QuotasList from '@/components/QuotasList.vue';

    const quotasListData = ref([]);
    const customerRoles = {
        driver: "driver",
        customer: "customer",
    };
    const startCountry = ref("pl");
    const endCountry = ref("ua");
    const startCity = ref("");
    const endCity = ref("");
    const serviceType = ref("TRANSPORT_ONLY");
    const citiesForStartCountry = ref([]);
    const citiesForEndCountry = ref([]);
    const customerRole = ref(customerRoles.driver);
    const currentPathname = location.pathname;
    const availableCountryOptions = [{
        label: "Poland",
        value: "pl"
    }, {
        label: "Ukraine",
        value: "ua"
    }];
    const availableServiceTypeOptions = [{
        label: "Driver help",
        value: "TRANSPORT_WITH_DRIVER_HELP",
    }, {
        label: "Multiple helpers",
        value: "TRANSPORT_WITH_MULTIPLE_HELPERS",
    }, {
        label: "Transportation only",
        value: "TRANSPORT_ONLY",
    }];
    const { replace } = useRouter();

    const fetchAvailableCities = async (isStart = true) => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_BASE_API_URL}/cities/${isStart ? startCountry : endCountry}`
            );
            const data = await response.json();

            if (isStart) {
                citiesForStartCountry.value = data;
            } else {
                citiesForEndCountry.value = data;
            }
        } catch (e) {
            console.error("Error fetching start available cities:", e);
        }
    };

    const handleOnChangeCountry = (e, isStart = true) => {
        const value = e.target.value;

        if (isStart) {
            startCity.value = value;
            fetchAvailableCities();
        } else {
            endCity.value = value;
            fetchAvailableCities(false);
        }
    };

    const handleOnChangeCity = (e, isStart = true) => {
        const value = e.target.value;

        if (isStart) {
            startCity.value = value;
        } else {
            endCity.value = value;
        }
    };

    const handleOnChange = (e) => {
        const value = e.target.value;
        customerRole.value = value;
    };

    // const handleGetPriceAPIPage = () => {
    //     replace("/price-docs");
    // };

    // const handleMissingFeatures = () => {
    //     alert("Hold tight, we are working on releasing this it");
    // };

    const handleQuotesSearch = async () => {
        quotasLoading.value = true;

        fetch(``)
    };

    const quotasLoading = ref(false);

    onMounted(() => {
        if (currentPathname === '/verification') {
            replace('/verification');
        } else if (currentPathname === '/confirm-reset-password') {
            replace('/confirm-reset-password');
        }
    })
</script>