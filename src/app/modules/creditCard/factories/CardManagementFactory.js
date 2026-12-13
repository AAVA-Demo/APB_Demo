(function(){
'use strict';
angular.module('creditCardModule').factory('CardManagementFactory',CardManagementFactory);
CardManagementFactory.$inject=['CreditCardDataService'];
function CardManagementFactory(CreditCardDataService){
return{sortCards:sortCards,filterCards:filterCards,compareCards:compareCards};
function sortCards(cards,field,reverse){
var sorted=cards.slice().sort(function(a,b){
if(a[field]<b[field])return-1;
if(a[field]>b[field])return 1;
return 0;});
return reverse?sorted.reverse():sorted;}
function filterCards(cards,status){
if(!status||status==='All')return cards;
return cards.filter(function(card){return card.status===status;});}
function compareCards(cardIds){
return CreditCardDataService.getAllCards().then(function(cards){
var selected=cards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
var metrics={totalSpend:selected.map(function(c){return c.outstandingAmount;}),utilizationRate:selected.map(function(c){return(c.outstandingAmount/c.creditLimit)*100;})};
return{cards:selected,comparisonMetrics:metrics};});}}
})();