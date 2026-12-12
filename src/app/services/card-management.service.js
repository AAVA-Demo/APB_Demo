(function(){
'use strict';
angular.module('creditCardApp').factory('CardManagementService',['$http','$q',function($http,$q){
const API_BASE='/api/cards';
let cachedCards=null;
return{
getAllCards:function(userId){
const deferred=$q.defer();
if(cachedCards){
deferred.resolve(cachedCards);
return deferred.promise;
}
$http.get(API_BASE,{params:{userId:userId}})
.then(function(response){
cachedCards=response.data;
deferred.resolve(cachedCards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCardById:function(cardId){
const deferred=$q.defer();
if(cachedCards){
const card=cachedCards.cards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject({message:'Card not found'});
}
}else{
deferred.reject({message:'No cached cards'});
}
return deferred.promise;
},
clearCache:function(){
cachedCards=null;
}
};
}]);
})();