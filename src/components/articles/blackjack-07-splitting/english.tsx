import React from 'react';
import { Anchor } from '../anchor';
import { ArticleContent } from '../article-data';
import { ArticleId } from '../article-id';
import { ArticleImage } from '../article-image';
import { ArticleLink } from '../article-link';
import { ResponsiveTable } from '../responsive-table';

export const english: ArticleContent = {
    title: 'Blackjack 07. Splitting',
    description: 'How to spot the Blackjack hands that are worth splitting',
    shareSentence: 'Never split 9s when the dealer has a 7',
    introduction: (
        <p>
            When the two cards in the initial player hand have the same symbol, some casinos allow
            splitting the hand. Since such pairs don't occur often, it is easy to get carried away
            by the thrill of doing something different. Unfortunately, splitting is not profitable
            in the majority of cases. Let's have a look at how splitting can help us increase our
            expected earnings
        </p>
    ),
    body: (
        <React.Fragment>
            <p>
                Splitting consists in separating the two cards of a hand and playing them as
                different hands. It requires putting another bet down for the additional hand we
                will be playing, and it is only possible when the two cards of the initial hand have
                the same symbol. The splitting rules vary depending on the casino, but they
                generally allow splitting a hand up to 3 times, they don't allow hitting split aces
                and they count a Blackjack after splitting as a score of 21.
            </p>
            <ArticleImage
                articleId={ArticleId.blackjack07Splitting}
                alt="Splitting a Blackjack hand"
                width={600}
                filename="splitting.png"
            />
            <p>
                As a rule of thumb, splitting is worth it when the probability of winning with the
                split hands is higher than the probability of winning with the original hand. Take
                an 8,8 hand for example. A score of 16 is the weakest possible hand for a player. We
                expect to lose money by either standing or drawing another card. Splitting can turn
                this weak hand into two potentially stronger hands. Conversely, we will not want to
                split a strong hand, as it could turn a good hand into two potentially weaker hands.
                That is the case for 10, 10 hands, for example.
            </p>
            <p>
                To identify the situations where we can benefit from splitting, we need to compute
                the edge of splitting for each possible initial pair, in the same fashion we did in{' '}
                <ArticleLink articleId={ArticleId.blackjack04OptimalActions}>chapter 4</ArticleLink>
                . Just like the edge of drawing, the edge of splitting comes from combining the edge
                of all the future scenarios we can get to with the next card. There are a couple
                particularities though:
            </p>
            <ul>
                <li>
                    Splitting a hand turns it into two hands with half the score, to which the
                    dealer deals one more card automatically. Splitting an 8,8 hand, for example,
                    turns a hand with score of 16 into two hands with score of 8, and they both
                    receive one more card. At practice, this makes the edge of splitting equal to
                    the edge of hitting a hand with half the score.
                </li>
                <li>
                    Splitting implies placing down another bet, but the edge of hitting a hand with
                    half the score doesn't account for the additional bet. Fortunately, both split
                    hands will always start from the same point, so they can only have the same
                    edge. Multiplying the edge by 2 is all we need to reflect the additional bet.
                </li>
            </ul>
            <p>This is what the edge of splitting an 8,8 hand looks like:</p>
            <ResponsiveTable<[string, string, string, string, string, string]>
                rows={[
                    ['Next card', 'Probability', 'Next score', 'Action', 'Edge', 'Edge (weighted)'],
                    ['A', '1 / 13', '9/19', 'Stand', '26.59%', '2.05%'],
                    ['2', '1 / 13', '10', 'Hit', '8.56%', '0.66%'],
                    ['3', '1 / 13', '11', 'Hit', '14.40%', '1.11%'],
                    ['4', '1 / 13', '12', 'Hit', '-33.04%', '-2.54%'],
                    ['5', '1 / 13', '13', 'Hit', '-37.82%', '-2.91%'],
                    ['6', '1 / 13', '14', 'Hit', '-42.26%', '-3.25%'],
                    ['7', '1 / 13', '15', 'Stand', '-43.68%', '-3.36%'],
                    ['8', '1 / 13', '16', 'Stand', '-43.68%', '-3.36%'],
                    ['9', '1 / 13', '17', 'Stand', '-29.17%', '-2.24%'],
                    ['10 - K', '4 / 13', '18', 'Stand', '-0.71%', '-0.22%'],
                    ['Edge', '', '', '', '', '-14.07% x2 = -28.14%']
                ]}
            />
            <p style={{ textAlign: 'center' }}>
                <i>
                    Source:{' '}
                    <Anchor url="https://capelski.github.io/blackjack-stats/en/optimal/analysis/8,8?d=all&s=1&a=split">
                        https://capelski.github.io/blackjack-stats/en/optimal/analysis/8,8?d=all&s=1&a=split
                    </Anchor>
                </i>
            </p>
            <p>
                Now we know how to obtain the edge of splitting. Let's recompute the table of
                optimal actions for each player score in the same way we did in chapter 4, including
                the option to split. Since splitting is only available for pairs, we will display
                pairs separately in the optimal actions table. The table reveals that, overall,
                splitting is only worth it when the player has either a pair of 8s or a pair of As.
            </p>
            <ResponsiveTable<[string, string, string, string, string, string]>
                rows={[
                    ['Hand', 'Stand', 'Hit', 'Double', 'Split', 'Action'],
                    ['A,A', '-43.68%', '-1.12%', '-32.54%', '26.05%', 'Split'],
                    ['2,2', '-43.68%', '-22.71%', '-87.36%', '-35.12%', 'Hit'],
                    ['...', '...', '...', '...', '...', '...'],
                    ['7,7', '-43.68%', '-42.26%', '-84.53%', '-45.98%', 'Hit'],
                    ['8,8', '-43.68%', '-50.93%', '-101.86%', '-28.14%', 'Split'],
                    ['9,9', '-0.71%', '-64.01%', '-128.03%', '-7.95%', 'Stand'],
                    ['10,10', '57.96%', '-85.90%', '-171.81%', '17.13%', 'Stand'],
                    ['2/12', '-43.68%', '-1.12%', '-32.54%', '-35.12', 'Hit'],
                    ['...', '...', '...', '...', '...', '...'],
                    ['7', '-43.68%', '-22.99%', '-71.82%', '-', 'Hit'],
                    ['8', '-43.68%', '-14.07%', '-47.87%', '-', 'Hit'],
                    ['9', '-43.68%', '-3.97%', '-19.64%', '-', 'Hit'],
                    ['10', '-43.68%', '8.56%', '14.37%', '-', 'Hit'],
                    ['...', '...', '...', '...', '...', '...'],
                    ['20', '57.96%', '-85.90%', '-171.81%', '-', 'Stand']
                ]}
            />
            <p style={{ textAlign: 'center' }}>
                <i>
                    Source:{' '}
                    <Anchor url="https://capelski.github.io/blackjack-stats/en/optimal/analysis/?d=all&s=1">
                        https://capelski.github.io/blackjack-stats/en/optimal/analysis/?d=all&s=1
                    </Anchor>
                </i>
            </p>
            <p>
                <i>
                    The table above reflects an interesting fact: splitting is profitable when the
                    edge of hitting a hand with half the score multiplied by 2 is greater than the
                    edge of any other action for the original hand. Here are a couple of examples:
                    <ul>
                        <li>
                            <b>8,8</b>. The optimal action when splitting is not allowed is
                            standing, with an edge of -43.68%. Hitting a hand with score of 8, has
                            an edge of -14.07%. Since -14.07% x 2 = -28.14% is greater than -43.68%,
                            splitting 8,8 is worth it.
                        </li>
                        <li>
                            <b>7,7</b>. The optimal action when splitting is not allowed is drawing
                            another card, with an edge of -42.26%. Hitting a hand with score of 7,
                            has an edge of -22.99%. Since -22.99% x 2 = -45.98% is less than
                            -42.26%, splitting 7,7 is not worth it.
                        </li>
                    </ul>
                </i>
            </p>
            <p>
                Just like doubling, splitting modifies the overall strategy's edge. In{' '}
                <ArticleLink articleId={ArticleId.blackjack02FinalScores}>chapter 2</ArticleLink>,
                we compiled a list of all the possible hands a player can end up with. How does
                splitting modify this list? When we split, we put down another bet and play two
                hands. Adding the final combinations for the second hand to the list would make the
                list harder to read and it would make the total probability exceed 100%, as
                equivalent post-split combinations would be listed twice. Let's try a different
                approach.
            </p>
            <ResponsiveTable<[string, string, string]>
                rows={[
                    ['Cards', 'Score', 'Probability'],
                    ['A, A, S left, A', '2/12', '0.05%'],
                    ['...', '...', '...'],
                    ['A, A, S left, K', '11/21', '0.05%'],
                    ['A, A, S right, A', '2/12', '0.05%'],
                    ['...', '...', '...'],
                    ['A, A, S right, K', '11/21', '0.05%'],
                    ['...', '...', '...'],
                    ['8, 8, S left, A', '9/19', '0.05%'],
                    ['...', '...', '...'],
                    ['Total', '', '101.18%']
                ]}
            />
            <p>
                The only thing we care about here is reflecting the additional bet we are placing
                every time we split. Let's say we split an 8,8 hand, turning it into two hands with
                score of 8. Each split 8 has the same probability of being dealt the same following
                card. For example, both hands have a probability of 1 in 13 of being dealt a 9 and
                becoming a 17. The probability of each split 8 of becoming a final hand of 17 is
                therefore the same. This is the case for every possible final hand we can get to
                after splitting. Relying on this "equal probabilities" principle, we can include the
                split hands in the list only once, and track down how many times each hand has been
                split.
            </p>
            <ResponsiveTable<[string, string, string, string]>
                rows={[
                    ['Cards', 'Score', 'Probability', 'Modifiers'],
                    ['A, A, S, A', '2/12', '0.05%', 'Split hand'],
                    ['...', '...', '...', '...'],
                    ['A, A, S, K', '11/21', '0.05%', 'Split hand'],
                    ['...', '...', '...', '...'],
                    ['8, 8, S, A', '9/19', '0.05%', 'Split hand'],
                    ['...', '...', '...', '...'],
                    ['Total', '', '100.00%', '']
                ]}
            />
            <p style={{ textAlign: 'center' }}>
                <i>
                    Source:{' '}
                    <Anchor url="https://capelski.github.io/blackjack-stats/en/optimal/hands/?d=all&s=1&cf=A%2CA">
                        https://capelski.github.io/blackjack-stats/en/optimal/hands/?d=all&s=1&cf=A%2CA
                    </Anchor>
                </i>
            </p>
            <p>
                Flagging the split hands allows us to group them separately when we calculate the
                final scores. We will have a different group for each final score and number of
                splits. This reflects the different ways there are to reach each final hand. We can
                get to a final score of 15, for example, by standing on a 9,6 hand, but also by
                splitting on a 8,8 hand and being dealt a 7. Both paths produce a final score of 15,
                but we want to treat the split hands separately as they involve an additional bet.
            </p>
            <ResponsiveTable<[string, string, string]>
                rows={[
                    ['Score', 'Modifiers', 'Probability'],
                    ['12', 'Split hand', '0.05%'],
                    ['', 'Double bet', '0.68%'],
                    ['13', 'Split hand', '0.05%'],
                    ['', 'Double bet', '0.68%'],
                    ['14', 'Split hand', '0.05%'],
                    ['', 'Double bet', '0.68%'],
                    ['15', '-', '11.73%'],
                    ['', 'Split hand', '0.11%'],
                    ['', 'Double bet', '0.68%'],
                    ['...', '...', '...']
                ]}
            />
            <p style={{ textAlign: 'center' }}>
                <i>
                    Source:{' '}
                    <Anchor url="https://capelski.github.io/blackjack-stats/en/optimal/scores?d=all&s=1">
                        https://capelski.github.io/blackjack-stats/en/optimal/scores?d=all&s=1
                    </Anchor>
                </i>
            </p>
            <p>
                In{' '}
                <ArticleLink articleId={ArticleId.blackjack03ExpectedEarnings}>
                    chapter 3
                </ArticleLink>
                , we then compared the expected final scores with the expected final scores of the
                dealer and grouped the scenarios by result. Again, some of the final score groups
                now involve additional bets, so we need to process those groups separately in the
                comparison with the dealer.
            </p>
            <ResponsiveTable<
                [string, string, string, string, string, string, string, string, string, string]
            >
                rows={[
                    ['', 'Modifiers', '17', '18', '19', '20', '21', 'BJ', '22+', 'Total'],
                    ['...', '...', '...', '...', '...', '...', '...', '...', '...', '...'],
                    [
                        '15',
                        '-',
                        '1.70%',
                        '1.64%',
                        '1.57%',
                        '2.11%',
                        '0.85%',
                        '0.56%',
                        '3.30%',
                        '11.73%'
                    ],
                    [
                        '',
                        'Split hand',
                        '0.02%',
                        '0.02%',
                        '0.01%',
                        '0.02%',
                        '8.1e-3%',
                        '5.3e-3%',
                        '0.03%',
                        '0.11%'
                    ],
                    [
                        '',
                        'Double bet',
                        '0.10%',
                        '0.10%',
                        '0.09%',
                        '0.12%',
                        '0.05%',
                        '0.03%',
                        '0.19%',
                        '0.68%'
                    ],
                    ['...', '...', '...', '...', '...', '...', '...', '...', '...', '...']
                ]}
            />
            <p style={{ textAlign: 'center' }}>
                <i>
                    Source:{' '}
                    <Anchor url="https://capelski.github.io/blackjack-stats/en/optimal/comparisons/matrix?d=all&s=1">
                        https://capelski.github.io/blackjack-stats/en/optimal/comparisons/matrix?d=all&s=1
                    </Anchor>
                </i>
            </p>
            <p>
                Having isolated the split scenarios allows us to calculate their contribution to the
                strategy edge. In the scenarios where we have a split hand, the pot variation will
                be multiplied by 2, as many times as the hand was split. Combining the edges for
                each group we then find out the edge of a strategy that involves splitting. In this
                case, -3.02%.
            </p>
            <ResponsiveTable<[string, string, string, string, string]>
                rows={[
                    ['Result', 'Modifiers', 'Bet multiplier', 'Probability', 'Pot variation'],
                    ['Wins', '-', '+1 bet', '33.13%', '+33.13% bet'],
                    ['', 'Blackjack', '+3/2 bets', '4.51%', '+6.76% bet'],
                    ['', 'Double bet', '+2 bets', '4.54%', '+9.08% bet'],
                    ['', 'Split hand', '+2 bets', '0.54%', '+1.08% bet'],
                    ['Pushes', '-', '+0 bets', '8.33%', '+0 bet'],
                    ['Losses', '-', '-1 bet', '44.73%', '-44.73% bet'],
                    ['', 'Double bet', '-2 bets', '3.63%', '-7.25% bet'],
                    ['', 'Split hand', '-2 bets', '0.55%', '-1.09% bet'],
                    ['Edge', '', '', '', '-3.02% bet']
                ]}
            />
            <p style={{ textAlign: 'center' }}>
                <i>
                    Source:{' '}
                    <Anchor url="https://capelski.github.io/blackjack-stats/en/optimal/results?d=all&s=1">
                        https://capelski.github.io/blackjack-stats/en/optimal/results?d=all&s=1
                    </Anchor>
                </i>
            </p>
            <p>
                There are additional situations where splitting yields better earnings. To identify
                them, we need to compute the edge of splitting for each possible dealer card. The
                same thing we did in{' '}
                <ArticleLink articleId={ArticleId.blackjack05DealerCard}>chapter 5</ArticleLink> for
                the edges of standing and drawing. Here are the optimal actions for each dealer card
                when the player is allowed to split. The strategy becomes harder to remember, but
                the expected earnings improve notably: -0.80%, compared to the -1.17% we had without
                splitting.
            </p>
            <ResponsiveTable<
                [
                    string,
                    string,
                    string,
                    string,
                    string,
                    string,
                    string,
                    string,
                    string,
                    string,
                    string
                ]
            >
                rows={[
                    ['Player score', '2', '3', '4', '5', '6', '7', '8', '9', '10 - K', 'A'],
                    ['A,A', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'H'],
                    ['2,2 - 3,3', 'H', 'H', 'P', 'P', 'P', 'P', 'H', 'H', 'H', 'H'],
                    ['4,4', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
                    ['5,5', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'H', 'H'],
                    ['6,6', 'H', 'P', 'P', 'P', 'P', 'H', 'H', 'H', 'H', 'H'],
                    ['7,7', 'P', 'P', 'P', 'P', 'P', 'P', 'H', 'H', 'H', 'H'],
                    ['8,8', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'H', 'H'],
                    ['9,9', 'P', 'P', 'P', 'P', 'P', 'S', 'P', 'P', 'S', 'S'],
                    ['10,10', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],
                    ['2/12 - 7/17', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
                    ['3/13', 'H', 'H', 'H', 'H', 'D', 'H', 'H', 'H', 'H', 'H'],
                    ['4/14 - 5/15', 'H', 'H', 'H', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],
                    ['6/16', 'H', 'H', 'D', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],
                    ['7/17', 'H', 'D', 'D', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],
                    ['8/18', 'S', 'D', 'D', 'D', 'D', 'S', 'S', 'H', 'H', 'H'],
                    ['9/19 - 10/20', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S'],
                    ['4 - 8', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H', 'H'],
                    ['9', 'H', 'D', 'D', 'D', 'D', 'H', 'H', 'H', 'H', 'H'],
                    ['10 - 11', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'H', 'H'],
                    ['12', 'H', 'H', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'],
                    ['13 - 16', 'S', 'S', 'S', 'S', 'S', 'H', 'H', 'H', 'H', 'H'],
                    ['17 - 20', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S']
                ]}
            />
            <p style={{ textAlign: 'center' }}>
                <i>
                    S = Stand / H = Hit / D = Double / P = Split.
                    <br />
                    Source:{' '}
                    <Anchor url="https://capelski.github.io/blackjack-stats/en/dealer/strategy?d=all&s=1&dsm=compact">
                        https://capelski.github.io/blackjack-stats/en/dealer/strategy?d=all&s=1&dsm=compact
                    </Anchor>
                </i>
            </p>
            <h3>Doubling after splitting</h3>
            <p>
                Some casinos allow doubling after having split a hand. If that is the case, we will
                want to split more hands, to take advantage of that doubling option in some cases
                and improve the edge even further. Here are different edge values for different
                configurations. You can find out the exact edge value for your casino by tweaking
                the settings at{' '}
                <Anchor url="https://capelski.github.io/blackjack-stats/en/dealer/results/?d=all&s=1&das=1">
                    https://capelski.github.io/blackjack-stats/en/dealer/results/?d=all&s=1&das=1
                </Anchor>
                .
            </p>
            <ResponsiveTable<[string, string, string]>
                rows={[
                    ['', 'Splitting', 'Splitting + Double after Splitting'],
                    ['Doubling 9, 10, 11', '-0.88%', '-0.77%'],
                    ['Doubling all', '-0.80%', '-0.68%']
                ]}
            />
        </React.Fragment>
    )
};
