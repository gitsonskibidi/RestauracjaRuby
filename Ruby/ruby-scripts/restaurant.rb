class Restaurant
  def initialize
    @reservations = []
  end

  def add_reservation(name, time)
    @reservations << { name: name, time: time }
  end

  def show_reservations
    if @reservations.empty?
      puts "Brak rezerwacji."
    else
      @reservations.each_with_index do |r, i|
        puts "#{i + 1}. #{r[:name]} - #{r[:time]}"
      end
    end
  end

  def show_menu
    puts "--- Menu ---"
    puts "1. Zupa dnia"
    puts "2. Schabowy z ziemniakami"
    puts "3. Sałatka grecka"
    puts "4. Deser: sernik"
    puts "5. Napój: kawa / herbata"
    puts "-------------"
  end
end

restaurant = Restaurant.new

loop do
  puts "\nWybierz akcję:"
  puts "1. Wyświetl menu."
  puts "2. Dodaj rezerwację (imię i godzina)."
  puts "3. Pokaż listę rezerwacji."
  puts "4. Wyjdź."
  print "> "
  choice = gets&.chomp

  case choice
  when "1"
    restaurant.show_menu
  when "2"
    print "Imię: "
    name = gets&.chomp
    print "Godzina: "
    time = gets&.chomp
    if name && time && !name.empty? && !time.empty?
      restaurant.add_reservation(name, time)
      puts "Rezerwacja dodana."
    else
      puts "Błędne dane."
    end
  when "3"
    restaurant.show_reservations
  when "4"
    puts "Do widzenia."
    break
  else
    puts "Nieznana opcja."
  end
end
