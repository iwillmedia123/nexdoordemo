# Features Layer Architecture

## Overview
The **Features Layer** contains modular, domain-driven feature slices. Each feature module encapsulates its own UI components, page views, feature hooks, local state, and mock data.

## Feature Modules
- `home/`: Landing page hero, service process motion sections, live stats.
- `house-cleaning/`: House cleaning service specs, scope breakdown, pricing views.
- `car-wash/`: Car wash & detailing vehicle categories, package specifications.
- `laundry/`: Weight-based laundry pricing, steam iron, dry clean options.
- `booking/`: Step-by-step 6-stage booking wizard workflow.
- `pricing/`: Interactive pricing calculators and comparison matrices.
- `customer/`: Customer account, address management, booking history.
- `admin/`: Operator dispatch dashboard & booking management.
- `blog/`: Articles, cleaning guides, and detailed post views.
- `faq/`: Frequently asked questions and help center categories.
- `gallery/`: Before/After transformation sliders & work showcases.

## Internal Feature Structure
Each feature module contains:
- `components/`: Feature-specific visual components.
- `hooks/`: Feature-specific custom React hooks.
- `types/`: Domain-specific types for the feature.
- `data/`: Feature-specific data models & constants.
- `pages/`: Page route containers for the feature.
- `utils/`: Feature helper functions.
