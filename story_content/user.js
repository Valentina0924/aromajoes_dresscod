window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script2 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script3 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script4 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script5 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script6 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script7 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script8 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script9 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script10 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script11 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script12 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script13 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script14 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script15 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script16 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script17 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script18 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script19 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script20 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script21 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script22 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script23 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script24 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script25 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script26 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script27 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script28 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script29 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script30 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script31 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script32 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script33 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script34 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script35 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script36 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script37 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script38 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script39 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script40 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script41 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script42 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script43 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script44 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script45 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script46 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script47 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script48 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script49 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script50 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script51 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script52 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script53 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script54 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script55 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script56 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script57 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script58 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script59 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script60 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script61 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script62 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script63 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script64 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script65 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script66 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script67 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script68 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script69 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script70 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script71 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script72 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script73 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script74 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script75 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script76 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script77 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script78 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script79 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script80 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script81 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script82 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script83 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script84 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script85 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script86 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script87 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script88 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script89 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script90 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script91 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script92 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script93 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script94 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script95 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script96 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script97 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script98 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script99 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script100 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script101 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script102 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script103 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script104 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script105 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script106 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script107 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script108 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script109 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script110 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script111 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script112 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script113 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script114 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script115 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script116 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script117 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script118 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script119 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script120 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script121 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

};
