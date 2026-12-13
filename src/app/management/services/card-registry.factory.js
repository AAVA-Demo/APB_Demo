(function(){
'use strict';
angular.module('creditCard.management').factory('CardRegistryFactory',['$window',function($window){
const STORAGE_KEY='cc_card_registry';
const TTL=3600000;
const factory={};
factory.cacheCards=function(cards){
const state={cards:cards,selectedCardId:null,lastUpdated:Date.now()};
$window.localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
return true;
};
factory.getCards=function(){
const stored=$window.localStorage.getItem(STORAGE_KEY);
if(!stored)return[];
try{
const state=JSON.parse(stored);
if(Date.now()-state.lastUpdated>TTL){
$window.localStorage.removeItem(STORAGE_KEY);
return[];
}
return state.cards||[];
}catch(e){
return[];
}
};
factory.setSelectedCard=function(cardId){
const stored=$window.localStorage.getItem(STORAGE_KEY);
if(stored){
try{
const state=JSON.parse(stored);
state.selectedCardId=cardId;
$window.localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
return true;
}catch(e){
return false;
}
}
return false;
};
factory.getSelectedCard=function(){
const stored=$window.localStorage.getItem(STORAGE_KEY);
if(!stored)return null;
try{
const state=JSON.parse(stored);
if(!state.selectedCardId||!state.cards)return null;
return state.cards.find(c=>c.cardId===state.selectedCardId)||null;
}catch(e){
return null;
}
};
factory.clearCache=function(){
$window.localStorage.removeItem(STORAGE_KEY);
};
return factory;
}]);
})();