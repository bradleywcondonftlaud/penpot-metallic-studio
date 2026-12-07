# Metallic Studio

**Design beyond solid colors.**

Metallic Studio is a free, open-source Penpot plugin
that enables designers to preview, select, and create
reusable metallic gradient assets directly within
their Penpot design libraries.

## Features

- 269 curated gradient presets
- 264 metallic gradients
- Five multicolor spectrum gradients
- Twenty-two metallic color families
- Twelve metallic reflection patterns
- Live gradient previews
- Color family filtering
- Individual and bulk asset creation
- Custom asset folder organization
- Duplicate asset prevention
- Light and dark theme support
- No external runtime dependencies
- No application analytics or tracking

## Installation

1. Open a design file in Penpot.
2. Open the Plugin Manager.
3. Enter the following manifest URL:

https://penpot-metallic-studio.bradleywcondonftlaud.workers.dev/manifest.json

4. Install Metallic Studio.
5. Approve the requested permissions.
6. Launch the plugin.

## Usage

1. Select a color family or view all gradients.
2. Preview the available metallic finishes.
3. Select one or more gradient presets.
4. Specify an asset folder.
5. Create the selected gradient assets.
6. Access your new gradients in your Penpot library.

Existing assets with matching names are skipped
to prevent duplicates.

## Live Preview

https://penpot-metallic-studio.bradleywcondonftlaud.workers.dev/

The standalone preview allows users to explore
the gradient catalog. Penpot is required to create
library assets.

## Technology Stack

- Penpot Plugin API
- JavaScript
- HTML5
- CSS3
- JSON
- Node.js
- npm
- Git and GitHub
- GitHub Actions
- Cloudflare Workers

Development was supported by AI-assisted tooling,
including ChatGPT.

## Local Development

Clone the repository:

    git clone https://github.com/bradleywcondonftlaud/penpot-metallic-studio.git
    cd penpot-metallic-studio

Run automated tests:

    npm test

Start the local development server:

    npm start

Local preview:

    http://localhost:4406/

Local plugin manifest:

    http://localhost:4406/manifest.json

## Permissions

Metallic Studio requests the following permissions:

- library:read
- library:write

These permissions are used to identify existing
assets and create reusable gradient assets.

## Privacy and Security

See PRIVACY.md and SECURITY.md for additional
information.

## Contributing

Community contributions, feature requests,
and bug reports are welcome.

See CONTRIBUTING.md for contribution guidelines.

## License

Metallic Studio is released under the MIT License.

## Author

Bradley Condon

Impact through Innovation.
