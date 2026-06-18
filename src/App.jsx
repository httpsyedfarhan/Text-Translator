import { useState } from "react"
import  axios from "axios"
import { LoaderCircle} from "lucide-react"

function App() {
  const [ textInput , setTextInput ] = useState("")
  const [ selectValue , setSelectValue ] = useState("")
  const [ result , setResult ] = useState("")
  const [ loading , setLoading ] = useState(false)
  const Translate = async () =>  {
    setLoading(true)
    try { 
      const options = {
      method: 'POST',
      url: 'https://google-translator9.p.rapidapi.com/v2',
      headers: {
         'x-rapidapi-key': '145e253010msh1d01b0b08f34b95p1a5f23jsnfe46dd28b8b7',
         'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
        'Content-Type': 'application/json'
       },
       data: {
       q: `${textInput}`,
      source: 'en',
      target: `${selectValue}`,
      format: 'text'
     }
};

    const response = await axios.request(options)
    console.log(response.data.data.translations[0].translatedText) 
    setResult(response.data.data.translations[0].translatedText)
    setLoading(false)
  } catch (error) {
        setLoading(false)
        console.log("error in translation:",error)
        
    }
  }
 return (
    <div className="h-screen w-screen bg-yellow-100 flex items-center justify-center">
      <div className="flex flex-col gap-y-20 items-center justify-center"> 
        <h1 className="font-bold text-2xl gap-y-3">Text Translator</h1>
    <div className="flex items-center flex-col gap-5 align-items justify-center" >
      <textarea name="input" className="bg-red-200 h-20 w-100 rounded outline-none px-2 py-5 text-lg" placeholder="Enter text to translate" onChange={(e)=>setTextInput(e.target.value)} ></textarea>
            <textarea name="input" className="bg-red-200 h-20 w-100 rounded outline-none px-2 py-5 text-lg" placeholder="Translated text" value={result} readOnly></textarea>
    </div>
    <div className="flex items-center gap-x-4">
      <label className="option">Translate to:</label>
      <select name="Languages" className="rounded border outline-none px-9 bg-blue-100 text-lg cursor-pointer" onChange = { (e) => setSelectValue(e.target.value) }>
        <option value="">Select Language</option>
        <option value="ta">Tamil</option>
        <option value="hi">Hindi</option>
        </select>
    </div>
      <button
        className="bg-slate-600 text-white w-100 h-10 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={Translate}
        disabled={loading}
      >
        {loading ? <LoaderCircle className="animate-spin h-5 w-5" /> : 'Translate'}
      </button>
    
      </div>
    </div>
  )
}

export default App