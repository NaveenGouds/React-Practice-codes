import React,{useState,useEffect} from "react";

export function DynamicHtml(){
    const [htmlContent,sethtmlContent]=useState('');
    
 useEffect(()=>{
    const fetchhtmlcontent=()=>{
        const htmldata = '<h1>Hello html!</h1><p>This is dynamic htmlcontent</p>'
        sethtmlContent(htmldata);
    } 
fetchhtmlcontent();
 },[])

    return(
        <div>
      <DynamicHtml html={htmlContent}></DynamicHtml>
        </div>
    )
}
