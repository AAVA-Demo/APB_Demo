(function(){
'use strict';
angular.module('multiCardModule').service('cardManagerService',['creditCardDataFactory','$cacheFactory','$q',function(creditCardDataFactory,$cacheFactory,$q){
var self=this;
var state={selectedCardId:null,cards:[],filterCriteria:{},isLoading:false};
self.loadAllCards=function(){
state.isLoading=true;
return creditCardDataFactory.getAllCards().then(function(cards){
state.cards=cards;
state.isLoading=false;
return cards;}).catch(function(error){
state.isLoading=false;
return $q.reject(error);});};
self.selectCard=function(cardId){
state.selectedCardId=cardId;};
self.getState=function(){
return state;};
}]);
})();