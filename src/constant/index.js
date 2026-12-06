import { useSelector } from "react-redux";
// import Showclasses from "../components/showclasses";
import { useState } from "react";
import Employee from "../veiws/Dashboard/employee/employee";
// import { VerifiedUserOutlined } from "@mui/icons-material";
import {
  Person,
  Badge,
  Phone,
  PersonOutline,
  CalendarMonth,
  PeopleAlt,
  LocationOn,
  Description,
  CreditCard,
  PhotoCamera,
  HowToReg
} from '@mui/icons-material';


const remarks = [
    {name:'Excellent'},
    {name:'Very Good'},
    {name:'Good'},
    {name: 'Average'},
    {name:'Poover'}
];

export const Main = ()=> {
    // const imageUrl = useSelector((State)=>State.Api.Imagelink);
    //   const [classData , setClassData] = useState(useSelector((state) => state.Showclasses.classes));

    // debugger;
    return{
    Track:{
        inputs:[
            {data: 'DKSD32165', type: 'text', required: true, name: 'email' , label:'Tracking'},
            // {data: 'WebSrn', type: 'text', required: true, name: 'password', label:'Password'},
        ],
        butn:'Track',
        forget:'Forgot Password ?',
        label:"Remeber this Device"
    },
    Login:{
        inputs:[
            {data: 'Phone Number', type: 'text', required: true, name: 'phone' , label:'Phone Number'},
            {data: 'Password', type: 'password', required: true, name: 'password', label:'Password'},
            // {data: 'WebSrn', type: 'text', required: true, name: 'password', label:'Password'},
        ],
        butn:'Log In',
        forget:'Forgot Password ?',
        label:"Remeber this Device"
    },
    PropertyRegistrationdata:{
        inputs:[
           
            // {data:'Name:', feildtype:'label' , lg: 12 , md: 12, sm: 12, xs: 12},
            {data: 'Address', type: 'text', required: true, name: 'address', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Details', type: 'text', required: true, name: 'details', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Address', type: 'text', required: true, name: 'address', feildtype:'input', lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            // { data: "Status", type: "slider", name: "cashOrLoan", feildtype: "slider", lg: 6, md: 6, sm: 6, xs: 12,  required: true,  },
            {data: 'Register Property', type: 'text', required: true, name: 'Roll', feildtype:'button', style: {marginTop:"10px"}, lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},

 
        ],
        subinputs:[

            //    {data: 'Select Main Property', type: 'text', required: true, name: 'main_prop_srn', feildtype:'branch',selectitems:['Student' ,'Teacher','Both'], lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},
            // {data: 'Property Name', type: 'text', required: true, name: 'prop_name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Property details', type: 'text', required: true, name: 'details', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Property Id', type: 'text', required: true, name: 'prop_id', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Address', type: 'text', required: true, name: 'address', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // { data: "Category", on:"Shop", off:"Home", type: "slider", name: "category", feildtype: "slider", lg: 6, md: 6, sm: 6, xs: 12,  required: true, style:{margin:"40px"} },
            // {data: 'Register Sub Property', type: 'text', required: true, name: 'Roll', feildtype:'button', style: {marginTop:"10px"}, lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            


            {data: 'Select Main Property', type: 'text', required: true, name: 'main_prop_srn', feildtype:'branch',selectitems:['Student' ,'Teacher','Both'], lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},
            {data: 'Property Id', type: 'text', required: true, name: 'prop_id', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Name', type: 'text', required: true, name: 'name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Address', type: 'text', required: true, name: 'address', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Owner Name', type: 'text', required: true, name: 'prop_name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Owner Name', type: 'text',  name: 'P_name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Father Name', type: 'text',  name: 'fname', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Owner  Father Name', type: 'text',  name: 'P_fname', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Owner Phone', type: 'text',  name: 'owner_phone', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            
            {data: 'Property details', type: 'text',  name: 'details', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'floors', type: 'text', required: false, name: 'floors', feildtype:'input', lg: 3 , md: 3, sm: 3, xs: 12, lang: 'en'},
            {data: 'room', type: 'text', required: false, name: 'room', feildtype:'input', lg: 3 , md: 3, sm: 3, xs: 12, lang: 'en'},
            {data: 'loung', type: 'text', required: false, name: 'loung', feildtype:'input', lg: 2 , md: 2, sm: 2, xs: 12, lang: 'en'},
            {data: 'balkony', type: 'text', required: false, name: 'balkony', feildtype:'input', lg: 2 , md: 2, sm: 2, xs: 12, lang: 'en'},
            {data: 'kitchen', type: 'text', required: false, name: 'kitchen', feildtype:'input', lg: 2 , md: 2, sm: 2, xs: 12, lang: 'en'},
            {data: 'washroom', type: 'text', required: false, name: 'washroom', feildtype:'input', lg: 2 , md: 2, sm: 2, xs: 12, lang: 'en'},
            { data: "category", on:"Shop", off:"Home", type: "slider", name: "category", feildtype: "slider", lg: 4, md: 4, sm: 4, xs: 12,  required: true, style:{margin:"40px"} },
            {data: 'Register Sub Property', type: 'text', required: true, name: 'Roll', feildtype:'button', style: {marginTop:"10px"}, lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            
        ],
        butn:'Register ثبت',
        style:'max-Width: 400px',
        // forget:'Forgot Password ?',
        // label:"Remeber this Device",
        title: 'Student Registration',
        description: 'Student Registration page'
    },
    Tenant:{
         inputs:[
           
            // {data:'Name:', feildtype:'label' , lg: 12 , md: 12, sm: 12, xs: 12},
            // {data: 'Name', type: 'text', required: true, name: 'name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'Name', type: 'text', required: true, name: 'name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'Ph'},

  {data: 'Pashto Name', icon: <Person /> ,type: 'text', required: true, name: 'P_name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'Ph'},

  {data: 'Tazkira', icon: <Badge /> ,type: 'text', required: false, name: 'tazkira', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},

  {data: 'Phone Number', icon: <Phone /> ,type: 'text', required: true, name: 'phone', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},

  {data: 'Pashto Father Name', icon: <PersonOutline /> ,type: 'text', name: 'P_fname', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'Ph'},

  {data: 'age', icon: <CalendarMonth /> ,type: 'number', required: false, name: 'age', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},

  {data: 'Refrence', icon: <PeopleAlt /> ,type: 'text', required: false, name: 'refrence', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},

  {data: 'Address', icon: <LocationOn /> ,type: 'text', required: false, name: 'address', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},

  {data: 'Details', icon: <Description /> ,type: 'text', required: false, name: 'details', feildtype:'input', lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},

  {data: 'Tazkira front', icon: <CreditCard /> ,type: 'text', name: 'tazkira_front', feildtype:'image', lg: 4 , md: 4, sm: 12, xs: 12, lang: 'en'},

  {data: 'Tazkira back', icon: <CreditCard /> ,type: 'text', name: 'tazkira_back', feildtype:'image', lg: 4 , md: 4, sm: 12, xs: 12, lang: 'en'},

  {data: 'Pictures', icon: <PhotoCamera /> ,type: 'text', name: 'pictures', feildtype:'image', lg: 4 , md: 4, sm: 12, xs: 12, lang: 'en'},

  {data: 'Register Tenant', icon: <HowToReg /> ,type: 'text', required: true, name: 'Roll', feildtype:'button', style: {marginTop:"10px"}, lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},

 
        ],
    },
    Agreement:{
         inputs:[
           
            // {data:'Name:', feildtype:'label' , lg: 12 , md: 12, sm: 12, xs: 12},
            {data: 'Start Date', type: 'text', required: true, name: 'startDate', feildtype:'date', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'کرایه نشین', type: 'number', required: true, name: 'Tenant', feildtype:'Tenant', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'End Date', type: 'text', required: true, name: 'endDate', feildtype:'date', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Subproperty', type: 'number', required: true, name: 'Subproperty', feildtype:'Subproperty', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'کرایه', type: 'number', required: true, name: 'rent', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            { data: "Category", on:"Afn", off:"Dollar", type: "slider", name: "rentcategory", feildtype: "slider", lg: 6, md: 6, sm: 6, xs: 12,  required: true, style:{marginTop:"22px"}, },
            // {data: 'اډوانس', type: 'text', required: true, name: 'advance', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data:'پیسو وصولی', feildtype:'label' , lg: 12 , md: 12, sm: 12, xs: 12},
            // {data: 'age', type: 'number', required: true, name: 'age', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Start Date', type: 'text',   name: 'PaymentStartDate', feildtype:'date', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'End Date', type: 'text',  name: 'PaymentEndDate', feildtype:'date', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'دا وسایلو پیسېې', type: 'text',  name: 'itemDeposits', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'Ph'},
            { data: "Category", on:"Afn", off:"Dollar", type: "slider", name: "advancecategory", feildtype: "slider", lg: 6, md: 6, sm: 6, xs: 12,  required: true, style:{marginTop:"22px"}, },
            {data: 'اډوانس', type: 'number',  name: 'advance', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'End Date', type: 'text', required: true, name: 'Terms', feildtype:'Terms', lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            {data: 'Make Agreement', type: 'text', required: true, name: 'Roll', feildtype:'button', style: {marginTop:"10px"}, lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            
 
        ],
        form:[
            {data: 'نوم', type: 'text',  required: true, name: 'name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'د پلار نوم', type: 'text',  required: true, name: 'father', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'د نيکه نوم', type: 'text', name: 'grandfather', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'جنسيت', type: 'text', name: 'gender', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'مدنی حالت', type: 'text', name: 'civilStatus', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: ' د کور د مشر سره اړیکه',  required: true, type: 'text', name: 'relation', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'تذکره شمیره', type: 'text', name: 'tazkira_number', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'د زیږون کال', type: 'text', name: 'dateOfBirth', feildtype:'date', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'د زیږون ځای', type: 'text', name: 'dateOfPlace', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'دتحصیل درجه ', type: 'text', name: 'Education', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'دنده', type: 'text', name: 'job', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: ' دنده ځای', type: 'text', name: 'jobPlace', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'حزب یا تنظیم', type: 'text', name: 'status', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'د تماس شمیره', type: 'text', name: 'contact_number', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'مشکوکیت', type: 'text', name: 'Mashkokiyat', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'عکس', type: 'text', name: 'image', feildtype:'image', lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},
            {data: 'Register Family Member', type: 'text', required: true, name: 'Roll', feildtype:'button', style: {marginTop:"10px"}, lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            
        ],
    },
    Employee:{
         inputs:[
           
            // {data:'Name:', feildtype:'label' , lg: 12 , md: 12, sm: 12, xs: 12},
            {data: 'Name', type: 'text', required: true, name: 'Name', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Father Name', type: 'text', required: true, name: 'fname', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Tazkira', type: 'number', required: true, name: 'tazkira', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Phone Number', type: 'text', required: true, name: 'phone', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Salary', type: 'text', required: true, name: 'salary', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'Ph'},
            {data: 'password', type: 'text', required: true, name: 'password', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'age', type: 'number',  name: 'age', feildtype:'input', lg: 4 , md: 4, sm: 4, xs: 12, lang: 'en'},
            {data: 'refrence', type: 'text', name: 'refrence', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Family Contact', type: 'text', name: 'family_contact', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data: 'registration_date', type: 'text', required: true, name: 'registration_date', feildtype:'input', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            // {data:'Registration Date', feildtype:'label' , lg: 12 , md: 12, sm: 12, xs: 12},
            { data: "Joining Date", type: "slider", name: "joining_date", feildtype: "date", lg: 5, md: 5, sm: 5, xs: 12,  required: true,  },
            { data: "Registration Date", type: "slider", name: "registration_date", feildtype: "date", lg: 5, md: 5, sm: 5, xs: 12,  required: true,  },
            // {data: 'Tazkira front', type: 'text', name: 'tazkira_front', feildtype:'image', lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},
            // {data: 'Tazkira back', type: 'text', name: 'tazkira_back', feildtype:'image', lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},
            {data: 'Pictures', type: 'text', name: 'pictures', feildtype:'image', lg: 2 , md: 2, sm: 12, xs: 12, lang: 'en'},
            {data: 'Address', type: 'text', required: true, name: 'address', feildtype:'input', lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            {data: 'Register Employee', type: 'text', required: true, name: 'Roll', feildtype:'button', style: {marginTop:"10px"}, lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            
 
        ],
    },
 
    
    CustomizeRoles:{
        inputs:[
            {data:'Student Registration', feildtype:'label' , lg: 3 , md: 3, sm: 12, xs: 12},
            {data: 'Yes', type: 'radio', name:'english', required: true, name: 'English-Center', feildtype:'radio', lg: 5 , md: 5, sm: 6, xs: 6,},
            {data: 'No', type: 'radio', name:'english', required: true, name: 'English-Center', feildtype:'radio', lg: 4 , md: 4, sm: 6, xs: 6,},

            {data:'Teacher Registration:', feildtype:'label' , lg: 3 , md: 3, sm: 12, xs: 12},
            {data: 'Yes', type: 'radio', name:'english', required: true, name: 'Arabic-Center', feildtype:'radio', lg: 5 , md: 5, sm: 6, xs: 6,},
            {data: 'No', type: 'radio', name:'english', required: true, name: 'Arabic-Center', feildtype:'radio', lg: 4 , md: 4, sm: 6, xs: 6,},

            {data:'Student Attendance', feildtype:'label' , lg: 3 , md: 3, sm: 12, xs: 12},
            {data: 'Yes', type: 'radio', name:'english', required: true, name: 'Computer-Center', feildtype:'radio', lg: 5 , md: 5, sm: 6, xs: 6,},
            {data: 'No', type: 'radio', name:'english', required: true, name: 'Computer-Center', feildtype:'radio', lg: 4 , md: 4, sm: 6, xs: 6,},

            {data:'Teacher Attendance', feildtype:'label' , lg: 3 , md: 3, sm: 12, xs: 12},
            {data: 'Yes', type: 'radio', name:'english', required: true, name: 'Holy-Quran', feildtype:'radio', lg: 5 , md: 5, sm: 6, xs: 6,},
            {data: 'No', type: 'radio', name:'english', required: true, name: 'Holy-Quran', feildtype:'radio', lg: 4 , md: 4, sm: 6, xs: 6,},

        ],
        holidays:[
            {data: 'Class Name', type: 'text', required: true, name: 'startDate', feildtype:'date', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Class Pashto Name', type: 'text', required: true, name: 'endDate', feildtype:'date', lg: 6 , md: 6, sm: 6, xs: 12, lang: 'en'},
            {data: 'Class Pashto Name', type: 'text', required: true, name: 'Category', feildtype:'select',selectitems:['Student' ,'Teacher','Both'], lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},
            {data: 'Class Pashto Name', type: 'text', required: true, name: 'Status', feildtype:'select',selectitems:['Present','Absent','Leave','Sick-leave'], lg: 6 , md: 6, sm: 12, xs: 12, lang: 'en'},
            {data: 'Comments', type: 'text', required: true, name: 'Comments', feildtype:'input', lg: 12 , md: 12, sm: 12, xs: 12, lang:'en'},
            {data: 'Annoucment of Holidays', type: 'text', required: true, name: 'Roll', feildtype:'button', lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
        ]
    },
    Expense:{
        inputs:[
            {data: 'AFN', type: 'number', required: true,  style:'max-width: 800px', name: 'Payment', feildtype:'input', lg: 8 , md: 8, sm: 12, xs: 12, lang:'en'},
            {data: 'Category', type: 'text', required: true, name: 'Category', feildtype:'cateExp', lg: 8 , md: 8, sm: 12, xs: 12, lang: 'en'},
            {data: 'Description', type: 'text', required: true,  style:'max-width: 800px', name: 'Description', feildtype:'input', lg: 8 , md: 8, sm: 12, xs: 12, lang:'en'},
        ],
        btn:{
            data:'Submit',
            style:{maxWidth: '850px'}
        },
        Date:[
             {data: 'Category', type: 'text', required: true, name: 'CategoryView', feildtype:'cateExpView', lg: 12 , md: 12, sm: 12, xs: 12, lang: 'en'},
            {data: 'Date', type: 'text', required: true,  style:{maxWidth: '800px'}, name: 'FromDate', feildtype:'date', lg: 4 , md: 4, sm: 6, xs: 12, lang:'en'},
            {data: 'Date', type: 'text', required: true,  style:{maxWidth: '800px'}, name: 'ToDate', feildtype:'date', lg: 4 , md: 4, sm: 6, xs: 12, lang:'en'},
        ]
    },
    Income:{
        inputs:[
            {data: 'Date', type: 'text', required: true,  style:{maxWidth: '800px'}, name: 'FromDate', feildtype:'date', lg: 6 , md: 4, sm: 6, xs: 12, lang:'en'},
            {data: 'Date', type: 'text', required: true,  style:{maxWidth: '800px'}, name: 'ToDate', feildtype:'date', lg: 6 , md: 4, sm: 6, xs: 12, lang:'en'},
        ],
        title:'Income',
        description: 'Income'
    },
    MyProfile:{
        title:'My-Profile',
        description:'My-Profile',
    },
    }
};