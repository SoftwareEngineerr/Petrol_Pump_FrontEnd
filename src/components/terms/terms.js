import React, { useEffect, useState } from "react";
import {
  Box,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
  Paper,
  Button
} from "@mui/material";

export default function TermsSelector(props) {
  console.log(props)
  // 10 static terms
  const staticTerms = [
    "",
   ];
  const staticTermsShop = [
    "Agreement is valid.",
    "3.	د دې دوکان کرایه نشین نسي کولای چي د دوکان د مالک بې اجازي بل چا ته دوکان تـــسليم او یا په کرایه ورکړي.",
    "4.	 ذکر شوی دوکان چی1  تشناب لري برق او اوبه یې فعال دی، دعزیز پلازا د دفتر دمسول کس لخوا وکرایه نشین ته په چیک ورکول سول لکه دروازی او د دروازی قلفان، دتشناب سیټ، دباندی هینداره،  ډبل ګلاسې هنداره قلف لرې، د عمومی برق سیسټم، د دوکان رنګمالی، د دغو ذکر سویو لوازم او سامان آلاتو عکسونه د عزیز پلازا د دفتر سره د تضمین په ډول ثبت او راجستر سوه، کوم چی  په اخیره ورځ به یی کرایه نشین بیرته هم دغه ډول دعکسونو مطابق سم سالم  عزیز پلازا دفتر ته ورتسلیموی .که چیری ددوکان کوم مربوطه شی چی پورته ذکرسول خراب یا له مینځه تللی وی کرایه نشین یی 100٪ په ترمیم کولوباندی مجبور دی .",
    "6.	دقرارداد دپسخه کیدو په صورت کی وکرایه نشین ته پیشکی وصول سوی کرایه واپس نه ورکول کیږی .",
    "7.	که چیری کرایه نشین دقرارداد ترختمیدو مخکی  ځای خالی کړ ددوکان دمالک 50٪ کمیشن هم دکرایه نشین پرغاړه دی .",
    "8.	کرايه نشین مکلف دي چې دبرق بیل په خپل معين وخت تاديه کړي ترڅو باقــــي داری پاتی نسي. ",
    "9.	کرایه نشین مکلف دی چی د قرارداد تر ختمیدو څخه لس ورځی مخکی قرارداد د نوی کیدو یا ختمیدو ته حاضر سی.",
    "All payments must be cleared before shipping.",
    "Customer agrees to safety guidelines.",
    "Any dispute will be handled legally."
  ];

  const [selectedTerms, setSelectedTerms] = useState([]);
  const [extraTermInput, setExtraTermInput] = useState("");
  const [extraTerms, setExtraTerms] = useState([]);

  // Handle static term checkbox selection
  const handleCheckboxChange = (term) => {
    setSelectedTerms((prev) =>
      prev.includes(term)
        ? prev.filter((t) => t !== term)
        : [...prev, term]
    );
  };

  // Add extra term
  const addExtraTerm = () => {
    if (extraTermInput.trim() === "") return;
    setExtraTerms((prev) => [...prev, extraTermInput]);
    setExtraTermInput(""); // clear input
  };

  // Combine static + extra terms
  const displayedTerms = [...selectedTerms, ...extraTerms];
  console.log("Selected Terms:", displayedTerms)

  useEffect(()=>{
    const data = [...selectedTerms, ...extraTerms]
      props.GetSelectedValue([data , props.name]);

  },[extraTerms , selectedTerms])



  return (
    <Box sx={{ width: "100%", maxWidth: 600, margin: "0 auto", mt: 4 }}>
      {/* <Typography variant="h6" gutterBottom>
        Select Agreement Terms
      </Typography> */}

      {/* Static Terms */}
      {/* <Box sx={{ display: "flex", flexDirection: "column" }}>
        {staticTerms.map((term, index) => (
          <FormControlLabel
            key={index}
            control={
              <Checkbox
                checked={selectedTerms.includes(term)}
                onChange={() => handleCheckboxChange(term)}
              />
            }
            label={term}
          />
        ))}
      </Box> */}

      {/* Extra Terms Input */}
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
         <Button variant="contained" onClick={addExtraTerm}>
          Add
        </Button>
        
        <TextField
          label=" اصطلاح اضافه کړئ"
          variant="outlined"
          fullWidth
          value={extraTermInput}
           inputProps={{
              style: { textAlign: 'right' }
            }}
          onChange={(e) => setExtraTermInput(e.target.value)}
        />
       
      </Box>

      {/* Result Display Box */}
      <Paper
        elevation={3}
        sx={{
          mt: 3,
          p: 2,
          minHeight: 150,
          whiteSpace: "pre-wrap",
          background: "#f5f5f5", textAlign:'right'
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
          نور شرایط:
        </Typography>

        {/* {displayedTerms.length === 0 ? (
          <Typography>No terms selected yet.</Typography>
        ) : (
          displayedTerms.map((term, i) => (
            <Typography key={i}>• {term}</Typography>
          ))
        )} */}
        {displayedTerms.map((term, i) => (
            <Typography key={i}>• {term}</Typography>
          ))}
      </Paper>
    </Box>
  );
}
