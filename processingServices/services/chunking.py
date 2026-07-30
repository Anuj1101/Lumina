def create_chunk(pages,chunk_size=1000,overlap=200):
    chunk=[]
    for page in pages:
        text=page["text"]
        page_no=page["page"]

        start=0
        while start<len(text):
            end=start+chunk_size
            chunk_text=text[start:end]
            chunk.append({
                'page':page_no,
                "text":chunk_text
            })
            start += chunk_size-overlap
    return chunk