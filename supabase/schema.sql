-- ============================================================
-- BVM Assistant — Supabase pgvector Setup
-- Run this entire script in your Supabase SQL Editor
-- ============================================================

-- 1. Enable the pgvector extension
create extension if not exists vector;

-- 2. Create the documents table
--    all-MiniLM-L6-v2 produces 384-dimensional embeddings
create table if not exists bvm_documents (
  id        bigserial primary key,
  content   text        not null,   -- "Q: ... A: ..." combined text
  question  text        not null,   -- original question
  answer    text        not null,   -- original answer
  embedding vector(384) not null,   -- the actual vector
  metadata  jsonb       default '{}'
);

-- 3. Create an index for fast approximate nearest-neighbour search
create index if not exists bvm_documents_embedding_idx
  on bvm_documents
  using ivfflat (embedding vector_cosine_ops)
  with (lists = 10);

-- 4. Match function used by our API route
create or replace function match_bvm_documents(
  query_embedding vector(384),
  match_threshold float  default 0.5,
  match_count     int    default 3
)
returns table (
  id         bigint,
  question   text,
  answer     text,
  content    text,
  similarity float
)
language sql stable
as $$
  select
    id,
    question,
    answer,
    content,
    1 - (bvm_documents.embedding <=> query_embedding) as similarity
  from bvm_documents
  where 1 - (bvm_documents.embedding <=> query_embedding) > match_threshold
  order by similarity desc
  limit match_count;
$$;
