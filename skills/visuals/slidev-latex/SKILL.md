---
name: slidev-latex
description: Write mathematical formulas and chemical equations in Slidev using built-in KaTeX - inline and block math, step-by-step line highlighting, mhchem and custom macros. Use for academic, scientific, data science or engineering presentations containing equations.
---

# Slidev LaTeX (KaTeX)

Slidev renders LaTeX with KaTeX out of the box.

## Inline and block math

```md
The loss is $L = -\sum_i y_i \log \hat{y}_i$ for each batch.

$$
\nabla_\theta J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x^{(i)}
$$
```

## Step-by-step highlighting

Highlight lines of a multi-line block click by click, like code:

```md
$$ {1|3|all}
\begin{aligned}
f(x) &= (x + 1)^2 \\
     &= x^2 + 2x + 1 \\
f'(x) &= 2x + 2
\end{aligned}
$$
```

Lines are separated by `\\`.

## Chemistry (mhchem)

```md
$\ce{CO2 + C -> 2 CO}$

$$
\ce{2H2 + O2 -> 2H2O}
$$
```

## Custom macros

`setup/katex.ts`:

```ts
import { defineKatexSetup } from '@slidev/types'

export default defineKatexSetup(() => ({
  macros: {
    '\\RR': '\\mathbb{R}',
    '\\E': '\\mathbb{E}',
  },
}))
```

Then `$f: \RR \to \RR$`.

## Layout tips

```md
---
layout: center
class: text-2xl
---

# Bayes' theorem

$$
P(A \mid B) = \frac{P(B \mid A)\, P(A)}{P(B)}
$$

<v-click>

- $P(A)$ — prior
- $P(A \mid B)$ — posterior

</v-click>
```

## Guidelines for agents

- Use `aligned` inside `$$` for multi-line derivations; KaTeX does not support every LaTeX package — stick to standard math macros.
- Escape currency dollar signs in prose (`\$5`) so they are not parsed as math.
- One key equation per slide, large (`class: text-2xl`), with symbols explained in bullets.
- Prefer `\,` spacing and `\left( … \right)` for readable output.
- KaTeX renders at build time, so equations look identical in PDF exports.
