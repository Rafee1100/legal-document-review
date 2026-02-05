cd "$(dirname "$0")/server"

if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

source venv/bin/activate

echo "Installing dependencies (this may take a few minutes on first run)..."
pip install -r requirements.txt

echo ""
echo "Starting Docling backend with MPS GPU acceleration..."
echo "API available at: http://localhost:8000"
echo "API docs at: http://localhost:8000/docs"
echo ""
python main.py
