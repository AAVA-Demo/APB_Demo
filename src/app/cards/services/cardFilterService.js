(function(){
'use strict';
angular.module('creditCardApp.cards').service('cardFilterService',[function(){
var self=this;self.filterCards=function(cards,filter){
return cards.filter(function(card){
var matchType=!filter.cardType||card.cardType===filter.cardType;var matchStatus=!filter.status||card.status===filter.status;var matchMinBalance=!filter.minBalance||card.availableCredit>=filter.minBalance;var matchMaxBalance=!filter.maxBalance||card.availableCredit<=filter.maxBalance;return matchType&&matchStatus&&matchMinBalance&&matchMaxBalance;});};}]);
})();