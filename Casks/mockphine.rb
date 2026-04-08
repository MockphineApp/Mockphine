cask "mockphine" do
  arch arm: "aarch64", intel: "x64"

  version "0.5.0"
  sha256 arm: "c2fe6b245accf94c76c3e6befc4002098500f6cfa45778e5db9da97ba8809b31",
         intel: "55892b8a9a8d0f47fb65b5df0dc937a1a67aa339ef5c5d4b2c0832261a93c9fa"

  url "https://github.com/MockphineApp/Mockphine/releases/download/v#{version}/Mockphine_#{version}_#{arch}.dmg",
      verified: "github.com/MockphineApp/Mockphine/"

  name "Mockphine"
  desc "Desktop mock API server with a bundled CLI"
  homepage "https://mockphine.com"

  livecheck do
    url "https://github.com/MockphineApp/Mockphine"
    strategy :github_latest
  end

  auto_updates true
  depends_on macos: ">= :catalina"

  app "Mockphine.app"
  binary "#{appdir}/Mockphine.app/Contents/MacOS/mockphine"
  manpage "#{appdir}/Mockphine.app/Contents/Resources/cli/man/mockphine.1"
  bash_completion "#{appdir}/Mockphine.app/Contents/Resources/cli/completions/mockphine.bash"
  fish_completion "#{appdir}/Mockphine.app/Contents/Resources/cli/completions/mockphine.fish"
  zsh_completion "#{appdir}/Mockphine.app/Contents/Resources/cli/completions/_mockphine"

  zap trash: [
    "~/Library/Application Support/Mockphine",
    "~/Library/Application Support/com.cuongnguyen.mockphine",
    "~/Library/Caches/com.cuongnguyen.mockphine",
    "~/Library/WebKit/com.cuongnguyen.mockphine",
  ]
end
