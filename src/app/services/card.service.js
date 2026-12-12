(function(){
'use strict';
angular.module('creditCardApp').factory('CardService',['$http','$q',function($http,$q){
const API_BASE='/api/cards';
let cardCache=null;
return{
getAllCards:function(){
if(cardCache){return $q.resolve(cardCache);}
return $http.get(API_BASE).then(response=>{
cardCache=response.data;
return cardCache;
}).catch(error=>{
console.error('Error fetching cards:',error);
return $q.reject(error);});
},
getCardById:function(cardId){
if(cardCache){
const card=cardCache.find(c=>c.cardId===cardId);
if(card){return $q.resolve(card);}
}
return $http.get(`${API_BASE}/${cardId}`).then(response=>response.data).catch(error=>{
console.error('Error fetching card details:',error);
return $q.reject(error);});
},
clearCache:function(){
cardCache=null;
}
};
}]);
})();