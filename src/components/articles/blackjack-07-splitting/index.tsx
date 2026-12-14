import { ArticleCategory } from '../article-category';
import { Article } from '../article-data';
import { ArticleId } from '../article-id';
import { Language } from '../language';
import { english } from './english';

export const blackjack07Splitting: Article = {
    content: () => english,
    metadata: {
        category: ArticleCategory.offTopic,
        date: '',
        duration: -1,
        id: ArticleId.blackjack07Splitting,
        languages: [Language.en],
        shareImage: 'splitting.png'
    }
};
