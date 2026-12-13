(function(){
'use strict';
angular.module('creditCardApp.cards').service('cardDisplayService',['$q','creditCardDataFactory','transactionService',function($q,$creditCardDataFactory,transactionService){
var self=this;self.getAllCards=function(){
var deferred=$q.defer();$q.all([$creditCardDataFactory.fetchCards(),transactionService.getCardWiseSpend()]).then(function(results){
var cards=results[0];var spendData=results[1];cards.forEach(function(card){
var spend=spendData.find(function(s){return s.cardId===card.cardId;});card.monthlySpend=spend?spend.amount:0;});deferred.resolve(cards);},function(error){
deferred.reject(error);});return deferred.promise;};}]);
})();