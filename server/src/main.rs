use std::env;

use anyhow::Result;
use futures_util::{SinkExt, StreamExt};
use log::info;
use tokio::net::{TcpListener, TcpStream};
use tokio_tungstenite::tungstenite::Message;

#[tokio::main]
async fn main() -> Result<()> {
    env_logger::try_init()?;

    let addr = env::args()
        .nth(1)
        .unwrap_or_else(|| "127.0.0.1:8080".to_string());

    let try_socket = TcpListener::bind(&addr).await;
    let listener = try_socket.expect("failed to bind");
    info!("listening on: {}", addr);

    while let Ok((stream, _)) = listener.accept().await {
        tokio::spawn(accept_connection(stream));
    }

    Ok(())
}

async fn accept_connection(stream: TcpStream) -> Result<()> {
    let addr = stream.peer_addr()?;
    let mut ws_stream = tokio_tungstenite::accept_async(stream).await?;

    info!("new WebSocket conn: {}", addr);

    while let Some(msg) = ws_stream.next().await {
        let msg = msg?;

        info!("recieved a message from {}: {}", addr, msg);

        if msg.is_text() || msg.is_binary() {
            ws_stream
                .send(Message::Text(format!("from server: {}", msg).into()))
                .await?;
        }
    }

    Ok(())
}
