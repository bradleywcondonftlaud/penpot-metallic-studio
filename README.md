# Metallic Studio

**Design beyond solid colors.**

Metallic Studio is a free, open-source Penpot plugin that simplifies the creation of sophisticated metallic gradients and reusable design system assets.

Create reflective surfaces featuring rich shadows, vibrant midtones, and luminous highlights without manually configuring individual gradient stops.

## Features

- 53 curated gradient presets.
- 48 metallic gradients across four color families.
- 12 distinct metallic reflection patterns.
- Five multicolor spectrum gradients.
- Live gradient previews.
- Color family filtering.
- Individual and bulk gradient selection.
- Custom asset folder organization.
- Duplicate asset prevention.
- Asset creation results and error reporting.
- Support for Penpot's light and dark themes.
- No external API or account required.

## Gradient Collection

| Collection | Presets |
|---|---:|
| Orchid | 12 |
| Raspberry | 12 |
| Vermilion | 12 |
| Amber | 12 |
| Spectrum | 5 |
| **Total** | **53** |

## Use Cases

Metallic Studio is designed for:

- UI and UX design
- Design system development
- Brand identity design
- Glassmorphic interfaces
- Buttons and interactive controls
- Icons and illustrations
- Decorative surfaces
- Website and application design

## Installation

Public installation instructions will be provided following the production deployment.

## Usage

1. Open a design file in Penpot.
2. Launch Metallic Studio from the Plugin Manager.
3. Select a color family.
4. Preview and select your preferred gradients.
5. Specify an asset folder.
6. Create the selected gradient assets.
7. Access the generated gradients through Assets → Colors.

Existing asset names are skipped rather than overwritten. If asset creation fails, inspect the library for partially created assets.

## Permissions

Metallic Studio requests the following Penpot permissions:

| Permission | Purpose |
|---|---|
| `library:read` | Identify existing assets and prevent duplicates. |
| `library:write` | Create reusable gradient assets. |

See [PRIVACY.md](PRIVACY.md) for additional information.

## Local Development

### Requirements

- Node.js
- Git
- Penpot

### Running the Plugin

Run `npm start` from the project directory.

The local development server exposes the plugin manifest at:

`http://localhost:4406/manifest.json`

Install this URL through Penpot's Plugin Manager.

The standalone interface can also be previewed at:

`http://localhost:4406/`

## Testing

Run `npm test` to execute the automated tests covering:

- Gradient catalog consistency
- Gradient stop validation
- Asset creation
- Duplicate prevention
- Invalid selections
- Custom asset folder organization

## Project Roadmap

Planned enhancements include:

- Custom color generation
- Adjustable reflection intensity
- Gradient direction controls
- JSON import and export
- CSS gradient export
- Chrome and brushed-metal materials
- Iridescent and holographic materials
- Liquid-glass effects

## Contributing

Community contributions, bug reports, and feature requests are welcome.

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

## Security

See [SECURITY.md](SECURITY.md) for vulnerability reporting instructions.

## License

Metallic Studio is distributed under the [MIT License](LICENSE).

## Author

**Bradley Condon**

Impact through Innovation.

Metallic Studio is an independent community project and is not officially affiliated with Penpot.