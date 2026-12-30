import base64
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

ROOT = Path(__file__).parent
st.set_page_config(page_title="Kejutan Tahun Baru 2027", page_icon="💌", layout="centered")
st.markdown("<style>#MainMenu,header,footer{display:none}.stApp{background:#21152F}"
            ".block-container{padding:0;max-width:760px}</style>", unsafe_allow_html=True)

def read(name):
    return (ROOT / "web" / name).read_text(encoding="utf-8")

mp3 = ROOT / "assets/audio/lagu.mp3"
audio = "data:audio/mpeg;base64," + base64.b64encode(mp3.read_bytes()).decode() if mp3.exists() else ""
page = (read("index.html").replace("/*CSS*/", read("style.css"))
        .replace("/*JS*/", read("app.js")).replace("__AUDIO__", audio))
if hasattr(st, "iframe"):
    st.iframe(page, height=760)
else:
    components.html(page, height=760)
