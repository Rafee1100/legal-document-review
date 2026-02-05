### Environment variable

copy `.env.example` to `.env` and add your google api key
### Setup Backend (Docling)
The backend is for document conversion.

```bash
cd server
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Run
Start the backend (in one terminal):
```bash
cd server
source venv/bin/activate
python main.py
```

Start the frontend (in another terminal):
```bash
yarn run dev
```

