# DSA Visualizer

An interactive full-stack playground for learning Stack, Queue, and Singly Linked List operations. The Python backend performs the algorithms and returns the updated state on every request; no visitor state is stored globally.

## Links

- Live Website: https://dsa-visualizer-fullstack.vercel.app/
- Backend API: https://dsa-visualizer-api-6jyg.onrender.com/
- GitHub Repository: https://github.com/universitys663-eng/dsa-visualizer-fullstack

## Features

- Stack: Push, Pop, Peek, Display, and LIFO visualization
- Queue: Enqueue, Dequeue, Front, Display, and FIFO visualization
- Singly Linked List: Insert, Delete, Search, Traverse, and pointer visualization
- Operation history, Big-O complexity, responsive layout, dark mode, loading/error states

## Local development

### Backend

```bash
cd backend
pip install -r requirements.txt
gunicorn app:app
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_URL` to the backend URL for a deployed frontend.

## Deployment

- Render: use `backend` as the root directory, `pip install -r requirements.txt` as the build command, and `gunicorn app:app` as the start command.
- Vercel: use `frontend` as the root directory and set `VITE_API_URL` to the public Render service URL.

## Credits

- **Project Owner and Director:** HABIB
- **Project Planning and AI Assistance:** OpenAI ChatGPT
- **Code Implementation, Testing and Deployment:** OpenAI Codex

This project acknowledges an AI-assisted development process.

## License

MIT License. See [LICENSE](LICENSE).
