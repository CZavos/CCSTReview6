const o = (t, ok, why) => ({ t, ok, why });
const QUESTIONS = [
{ topic:"Switch forwarding", q:"A switch receives an Ethernet frame on port 3. The destination MAC address is a unicast address that is not in the switch's MAC address table. What does the switch do?",
  key:"A switch floods frames whose destination it doesn't know (unknown unicast), and also floods broadcasts. It learns from source addresses, so the reply from the destination teaches it where that device is.",
  options:[
  o("It floods the frame out every port in the VLAN except port 3.", true, "With no table entry, the switch can't tell which port leads to the destination, so it sends the frame everywhere except where it came in. The real destination receives it, and its reply lets the switch learn that MAC and port."),
  o("It drops the frame.", false, "Switches only drop frames in special cases, such as errors or a security rule like port security. An unknown destination isn't an error, and dropping these frames would stop any new device from being reached."),
  o("It forwards the frame to the default gateway.", false, "A switch works at Layer 2 using MAC addresses and doesn't know about IP addresses or default gateways. A router only gets the frame if the flood reaches its port or the frame is addressed to it."),
  o("It sends the frame back out port 3 and waits for a reply.", false, "A switch never sends a frame back out the port it arrived on. That would just bounce the frame back to the sender.")] },
{ topic:"UDP vs. TCP", q:"A student on a live video call sees the picture freeze briefly, but the call keeps going. Which statement best explains why real-time calls usually use UDP instead of TCP?",
  key:"UDP trades reliability for speed. Late data in a live call is useless, so it's better to skip lost packets than wait for retransmissions.",
  options:[
  o("UDP doesn't retransmit lost data, so the call keeps moving instead of waiting for packets that would arrive too late to be useful.", true, "Real-time traffic is sensitive to delay. A resent packet from half a second ago is no use in a live conversation, so UDP's low overhead and lack of retransmission is the better fit."),
  o("UDP guarantees that every segment arrives in order.", false, "That is a TCP feature. UDP has no sequence tracking or acknowledgments, so it guarantees neither delivery nor order."),
  o("UDP has more overhead than TCP, which makes video higher quality.", false, "It's the other way around. UDP has a small, simple header and less overhead than TCP, and overhead doesn't improve video quality."),
  o("UDP sets up a three-way handshake before sending any video.", false, "The three-way handshake belongs to TCP. UDP is connectionless and starts sending immediately.")] },
{ topic:"Hexadecimal addressing", q:"Which two addressing schemes use hexadecimal numbers?", hint:"Choose two.",
  key:"MAC addresses and IPv6 addresses are written in hexadecimal. IPv4 addresses, masks and port numbers are written in decimal.",
  options:[
  o("IPv6 addresses", true, "IPv6 addresses are 128 bits written as eight groups of hex digits, such as 2001:db8:10::1."),
  o("MAC addresses", true, "A MAC address is 48 bits written as 12 hex digits, such as 00-1A-2B-3C-4D-5E."),
  o("IPv4 addresses", false, "IPv4 addresses are written in dotted decimal, such as 192.168.1.10. (They are 32-bit binary underneath, but not hex.)"),
  o("TCP and UDP port numbers", false, "Port numbers are written in decimal, from 0 to 65535, such as 443."),
  o("Subnet masks such as 255.255.255.0", false, "Masks are written in dotted decimal. The hex-looking form isn't used for IPv4 masks.")] },
{ topic:"Application attacks", q:"A site's login form lets a visitor type ' OR '1'='1 into the password box and get logged in without a valid password. What kind of attack is this?",
  key:"SQL injection works by putting database commands into a form field the application passes straight to its SQL database.",
  options:[
  o("SQL injection", true, "The attacker's input is treated as part of the SQL query, changing its logic so the password check always passes."),
  o("Cross-site scripting", false, "XSS injects script that runs in other users' browsers. It doesn't change a database query."),
  o("Buffer overflow", false, "A buffer overflow sends more data than a memory area can hold to corrupt memory. It doesn't manipulate a database query."),
  o("Denial of service", false, "A DoS attack tries to make a service unavailable. This attack got the attacker in.")] },
{ topic:"Application attacks", q:"An attacker posts a comment on a forum with a hidden script in it. Every visitor who views the comment runs the script, which sends their session cookie to the attacker. What kind of attack is this?",
  key:"XSS injects script into a trusted page so it runs in the victim's browser. SQL injection targets the database instead.",
  options:[
  o("Cross-site scripting (XSS)", true, "The malicious script is stored on a trusted site and runs in each visitor's browser, letting the attacker steal data such as cookies."),
  o("SQL injection", false, "SQL injection attacks the database behind a site. Here the harm happens in the visitors' browsers."),
  o("Buffer overflow", false, "That attack overruns a memory buffer in a program. Nothing here involves memory corruption."),
  o("Brute-force password attack", false, "A brute-force attack guesses passwords repeatedly. This attacker stole session cookies without guessing anything.")] },
{ topic:"Network commands", q:"A technician suspects malware is making unexpected connections from a PC. Which command lists the active network connections and the ports in use on that host?",
  key:"netstat shows connections and listening ports. ipconfig shows IP settings, nslookup tests DNS, and tracert shows the path to a destination.",
  options:[
  o("netstat", true, "netstat lists active TCP connections and the local and remote addresses and ports, which is what is needed to spot suspicious connections."),
  o("ipconfig", false, "ipconfig displays the PC's own IP address, mask and gateway. It doesn't list connections."),
  o("nslookup", false, "nslookup queries a DNS server to resolve names. It shows nothing about the PC's connections."),
  o("tracert", false, "tracert shows the routers along the path to a single destination, not the connections on the PC.")] },
{ topic:"Network commands", q:"A user can't get online, and a technician wants to see the PC's IP address, subnet mask and default gateway. Which Windows command displays these?",
  key:"ipconfig displays a host's IP configuration. Use ipconfig /all for more detail such as the MAC address and DNS servers.",
  options:[
  o("ipconfig", true, "ipconfig shows the IP address, subnet mask and default gateway for each network adapter."),
  o("netstat", false, "netstat shows connections and ports, not the adapter's address settings."),
  o("ping", false, "ping tests whether a destination replies. It doesn't display the PC's own configuration."),
  o("nslookup", false, "nslookup tests name resolution through DNS. It doesn't show the host's IP settings.")] },
{ topic:"ARP", q:"A PC needs to send a frame to a printer on its own LAN. It knows the printer's IPv4 address but not its MAC address. Which protocol does the PC use to find the MAC address?",
  key:"ARP maps a known IPv4 address to an unknown MAC address on the local network, using a broadcast request.",
  options:[
  o("ARP", true, "The PC broadcasts an ARP request asking who has that IP address, and the printer replies with its MAC address. The PC stores it in its ARP cache."),
  o("DNS", false, "DNS resolves names, such as a website name, to IP addresses. It doesn't find MAC addresses."),
  o("DHCP", false, "DHCP assigns IP configuration to hosts. It doesn't look up the MAC address of another device."),
  o("ICMP", false, "ICMP carries messages like ping and error reports. It still needs the destination MAC address to be delivered, so it can't find it.")] },
{ topic:"Troubleshooting methods", q:"A technician fixing a PC that can't get online first checks that the cable is plugged in and the link light is on, then verifies the IP address, and finally tests the browser. Which approach is this?",
  key:"Bottom-up starts at the physical layer and moves up. Top-down starts at the application. Divide-and-conquer starts in the middle.",
  options:[
  o("Bottom-up", true, "The technician starts at the physical layer (cable, link light) and works up through the network layer to the application."),
  o("Top-down", false, "Top-down would start at the application, such as the browser, and work downward."),
  o("Divide-and-conquer", false, "That approach starts at a middle layer, such as testing with ping, and then moves up or down depending on the result."),
  o("Comparison", false, "Comparison compares a non-working setup against a working one to spot differences. Nothing is compared here.")] },
{ topic:"Troubleshooting methods", q:"A technician replaces a suspect network cable with one known to be good, and the problem disappears. Which troubleshooting approach is this?",
  key:"Substitution swaps a suspect part for a known-good one. Comparison compares configurations between working and non-working systems.",
  options:[
  o("Substitution", true, "Swapping a suspect component for a known-good one tells you right away whether that component was the cause."),
  o("Comparison", false, "Comparison checks a non-working device's settings against a working device. No settings are compared here."),
  o("Bottom-up", false, "Bottom-up describes the order of checking (physical layer first). Swapping a part is the substitution method."),
  o("Top-down", false, "Top-down starts at the application layer. Replacing a cable is a Layer 1 action.")] },
{ topic:"Patching", q:"Which is an advantage of using an automated patch management service across a company's computers?",
  key:"Automated patching gives administrators central control: scheduling, deployment and reports on which systems are missing updates.",
  options:[
  o("Administrators can schedule updates centrally and see which computers still need patches.", true, "Central control makes patching consistent, and the reports show which systems are missing updates so gaps can be closed."),
  o("Every user must approve each update before it installs.", false, "That is the opposite of the benefit. Automated patching lets administrators push updates without depending on each user."),
  o("Each computer must connect to the vendor's servers to download its own patches.", false, "Patch services usually download once and distribute locally, which saves internet bandwidth."),
  o("Patches no longer need to be tested.", false, "Patches should still be tested, since an update can break an application. Automation makes deployment easier but does not replace testing.")] },
{ topic:"Patching", q:"Why do security professionals recommend installing operating system and application patches promptly?",
  key:"Patches fix known vulnerabilities, and attackers actively exploit systems that have not been updated.",
  options:[
  o("They fix known vulnerabilities that attackers could exploit.", true, "Once a flaw is public, attackers target unpatched systems. Installing the patch closes that hole."),
  o("They make a firewall and antivirus software unnecessary.", false, "Security works in layers. Patching reduces risk but doesn't replace a firewall or antivirus."),
  o("They remove the need for strong passwords.", false, "Patches fix software flaws. Weak passwords are a separate risk that patches don't address."),
  o("They only add new features, so they can be skipped.", false, "Patches often add features, but the main reason to install them is security. Skipping them leaves known flaws open.")] }
];

const $ = id => document.getElementById(id);
const show = id => ["start","quiz","results"].forEach(s => $(s).hidden = s !== id);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let deck = [], cur = 0, checked = false, results = [];

function render() {
  const q = deck[cur], multi = q.options.filter(x => x.ok).length > 1;
  checked = false;
  $("progress").textContent = `Question ${cur + 1} of ${deck.length}`;
  $("fill").style.width = `${(cur / deck.length) * 100}%`;
  $("qText").textContent = q.q; $("hint").textContent = q.hint || "";
  $("ansErr").hidden = true; $("feedback").hidden = true; $("actionBtn").textContent = "Check answer";
  const box = $("answers"); box.innerHTML = "";
  q.options.forEach(opt => {
    const wrap = document.createElement("div"); wrap.className = "optwrap";
    const lab = document.createElement("label"); lab.className = "opt";
    const inp = document.createElement("input"); inp.type = multi ? "checkbox" : "radio"; inp.name = "opt";
    const span = document.createElement("span"); span.textContent = opt.t;
    lab.append(inp, span); wrap.append(lab); box.append(wrap);
  });
}

function check() {
  const q = deck[cur], wraps = [...$("answers").children];
  const sel = wraps.map(w => w.querySelector("input").checked);
  if (!sel.some(Boolean)) { $("ansErr").textContent = "Choose an answer first."; $("ansErr").hidden = false; return; }
  $("ansErr").hidden = true; checked = true;
  const ok = q.options.every((x, i) => x.ok === sel[i]);
  results.push({ topic: q.topic, ok });
  wraps.forEach((w, i) => {
    const x = q.options[i], lab = w.firstChild;
    lab.querySelector("input").disabled = true; lab.classList.add("locked");
    if (x.ok) lab.classList.add("ok"); else if (sel[i]) lab.classList.add("no");
    const tag = x.ok ? (sel[i] ? "✓ Correct, you chose this" : "✓ Correct answer (you missed this)") : (sel[i] ? "✗ Wrong, you chose this" : "✗ Wrong");
    const p = document.createElement("p"); p.className = "why";
    const b = document.createElement("b"); b.textContent = tag + ". ";
    p.append(b, x.why); w.append(p);
  });
  const fb = $("feedback"); fb.hidden = false; fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = "";
  const h = document.createElement("h3"); h.textContent = ok ? "Correct!" : "Not quite.";
  const p = document.createElement("p"); p.textContent = "Key idea: " + q.key;
  fb.append(h, p);
  $("actionBtn").textContent = cur === deck.length - 1 ? "See results" : "Next question";
  wraps[0].scrollIntoView({ behavior: "smooth", block: "start" });
}

function finish() {
  show("results");
  const score = results.filter(r => r.ok).length;
  $("score").textContent = `You scored ${score} of ${deck.length} (${Math.round(score / deck.length * 100)}%)`;
  const by = {}; results.forEach(r => { by[r.topic] = by[r.topic] || [0, 0]; by[r.topic][1]++; if (r.ok) by[r.topic][0]++; });
  const t = $("topics"); t.innerHTML = "";
  Object.entries(by).forEach(([k, [a, b]]) => {
    const d = document.createElement("div"); const l = document.createElement("span"); l.textContent = k;
    const r = document.createElement("strong"); r.textContent = `${a}/${b}` + (a < b ? " – review this" : "");
    d.append(l, r); t.append(d);
  });
}

$("startBtn").onclick = () => {
  deck = shuffle(QUESTIONS).map(q => ({ ...q, options: shuffle(q.options) }));
  cur = 0; results = []; show("quiz"); render();
};
$("actionBtn").onclick = () => {
  if (!checked) return check();
  if (cur === deck.length - 1) return finish();
  cur++; render(); window.scrollTo({ top: 0, behavior: "smooth" });
};
$("retryBtn").onclick = () => $("startBtn").click();
