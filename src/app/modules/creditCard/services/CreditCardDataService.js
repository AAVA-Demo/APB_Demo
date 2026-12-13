(function(){
'use strict';
angular.module('creditCardModule').service('CreditCardDataService',CreditCardDataService);
CreditCardDataService.$inject=['ApiGatewayService','$q'];
function CreditCardDataService(ApiGatewayService,$q){
var cache={data:null,timestamp:null};
var TTL=60000;
this.getAllCards=function(){
var now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<TTL){
return $q.resolve(cache.data);}
return ApiGatewayService.get('/cards').then(function(data){
cache.data=data;
cache.timestamp=now;
return data;}).catch(function(){
return mockCards();});};
this.getCardById=function(cardId){
return this.getAllCards().then(function(cards){
return cards.find(function(c){return c.cardId===cardId;});});};
function mockCards(){
return[{cardId:'1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,dueDate:new Date('2024-02-15'),status:'Active'},{cardId:'2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,dueDate:new Date('2024-02-20'),status:'Active'},{cardId:'3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,dueDate:new Date('2024-02-25'),status:'Active'}];}}
})();