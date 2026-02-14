import { PolicyChunk, VectorEntry } from "@/types";

class VectorStore {
  private entries: VectorEntry[] = [];
  private vocabulary: string[] = [];

  addChunk(chunk: PolicyChunk) {
    const text = `${chunk.section} ${chunk.content} ${chunk.keywords.join(" ")}`.toLowerCase();
    this.updateVocabulary(text);
    const vector = this.textToVector(text);
    this.entries.push({ chunk, vector });
  }

  addChunks(chunks: PolicyChunk[]) {
    const allTexts = chunks.map(
      (c) => `${c.section} ${c.content} ${c.keywords.join(" ")}`.toLowerCase()
    );
    for (const text of allTexts) {
      this.updateVocabulary(text);
    }
    for (let i = 0; i < chunks.length; i++) {
      const vector = this.textToVector(allTexts[i]);
      this.entries.push({ chunk: chunks[i], vector });
    }
  }

  search(query: string, topK: number = 5, providerFilter?: string): PolicyChunk[] {
    const queryVector = this.textToVector(query.toLowerCase());
    const scored = this.entries
      .filter((e) => !providerFilter || e.chunk.provider.toLowerCase().includes(providerFilter.toLowerCase()))
      .map((entry) => ({
        chunk: entry.chunk,
        score: this.cosineSimilarity(queryVector, entry.vector),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    return scored.map((s) => s.chunk);
  }

  getEntryCount(): number {
    return this.entries.length;
  }

  private updateVocabulary(text: string) {
    const words = this.tokenize(text);
    for (const word of words) {
      if (!this.vocabulary.includes(word)) {
        this.vocabulary.push(word);
      }
    }
  }

  private tokenize(text: string): string[] {
    return text
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2);
  }

  private textToVector(text: string): number[] {
    const words = this.tokenize(text);
    const tf: Record<string, number> = {};
    for (const word of words) {
      tf[word] = (tf[word] || 0) + 1;
    }
    const maxTf = Math.max(...Object.values(tf), 1);
    return this.vocabulary.map((term) => (tf[term] || 0) / maxTf);
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const len = Math.min(a.length, b.length);
    let dot = 0,
      normA = 0,
      normB = 0;
    for (let i = 0; i < len; i++) {
      dot += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }
    const denom = Math.sqrt(normA) * Math.sqrt(normB);
    return denom === 0 ? 0 : dot / denom;
  }
}

export const vectorStore = new VectorStore();
