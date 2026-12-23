DIAL THE OLD GODS
Pre-release demo, version 0.1.0-demo

A keyboard-only game about a 1993 home PC, a 2400 baud modem and the
boards that answer when you dial. This is an unfinished pre-release:
things will change, and saves from it may not load in later versions.


STARTING IT

  Windows   Run DialTheOldGods.exe. Windows may warn that the program is
            from an unknown publisher: choose "More info", then "Run
            anyway".

  macOS     Open Dial_the_Old_Gods.app. The app is not notarised, so the
            first time, right-click (or Control-click) it, choose Open,
            and confirm. If macOS says the app is damaged, open Terminal
            and run:
              xattr -dr com.apple.quarantine Dial_the_Old_Gods.app

  Linux     Run ./DialTheOldGods.x86_64 (64-bit, x86). If it will not
            start, make it executable first:
              chmod +x DialTheOldGods.x86_64

  Browser   The web build (the -web zip) is a page to put on a web
            server: it will not run opened straight from a folder. Click
            the picture once so the keys and the sound reach the game.


PLAYING

Everything is done from the keyboard; there is no mouse.

  On the title screen   the arrow keys and Enter.
  At the C:\> prompt    type a command and press Enter.
                        TYPE C:\DUSK\QUICKREF.TXT | MORE lists the
                        commands. TERM is the terminal program; inside it
                        Alt-D opens the dialing directory and Alt-X
                        leaves. NOTES is your notebook. SHUTDOWN ends the
                        night.
                        F2, F3 and F4 do what Alt-D, Alt-H (hang up) and
                        Alt-X do, for a browser or a keyboard that keeps
                        those for itself.
  F9, F10               music on or off, next track.
  F11                   full screen.
  F12                   leave the night and return to the title.
  Del during start-up   the machine's SETUP (volumes, quick start-up).

The first board to call is PINECREST EXCHANGE, already in TERM's
directory. Log in as NEW and read the new caller's guide in its file
area.


SAVES

The game saves as each night begins, in three slots. Saves and settings
are kept in your user data folder:

  Windows   %APPDATA%\Godot\app_userdata\Dial_the_Old_Gods
  macOS     ~/Library/Application Support/Godot/app_userdata/Dial_the_Old_Gods
  Linux     ~/.local/share/godot/app_userdata/Dial_the_Old_Gods
  Browser   in that browser's own storage for the page: clearing the
            site's data deletes them, and another browser or computer
            does not see them.


CREDITS

See CREDITS.txt and FONT-LICENSE.txt beside this file.
