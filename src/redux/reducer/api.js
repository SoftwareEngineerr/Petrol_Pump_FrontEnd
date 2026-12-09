import { UserData } from "../../hooks/FirstTimeWebSrn/Websrn";


// const web = 'https://azizibackend.xaosoft.com/';
const web = 'http://localhost:4000/'
// const web = 'https://school.wasily.net/';
// const imagesServer = 'https://azizibackend.xaosoft.com'
const imagesServer = 'http://localhost:4000/public/'


const initialState = {
    // web : 'https://azizibackend.xaosoft.com',
    web: 'https://localhost:4000',
    //website api's
    Registration: `${web}registration`,
    Login: `${web}login`,
    imagesServer,

    // Tenant
    Addtenant: `${web}dashboard/addtenant`,
    Gettenant: `${web}dashboard/gettenant`,


    // image
    Imagelink: `${web}dashboard/createFolder`,

    // List Properties
    Listproperties: `${web}dashboard/Property/list`,
    Propertyagreement: `${web}dashboard/Property/createagreement`,


    // Electricity bill
    ShowElectricitybill: `${web}dashboard/bill/electricity/list`,
    AddElectricityBill: `${web}dashboard/bill/electricity/add`,



    // Show property
    ShowPropertyWithTenants: `${web}dashboard/property/gettenants`,
    FinancialDetails: `${web}dashboard/property/FinancialDetails`,
    AddBill: `${web}dashboard/property/bill/add`,


    TerminateProperty: `${web}dashboard/property/terminate`,
    ShowAgreement: `${web}dashboard/property/agreement/`,


    // Show bill Details
    ShowBillDetails: `${web}dashboard/property/billDetails`,

    Summary: `${web}dashboard/summary`,

    

};

const Api = (state = initialState) => {
    return state;
}
export default Api;
