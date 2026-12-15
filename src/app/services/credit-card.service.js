(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q',function($http,$q){
var API_BASE='/api';
this.enrichWithCardDetails=function(transactions){
if(!transactions||!transactions.length){
return $q.resolve(transactions);
}
var cardIds=transactions.map(function(t){return t.cardId;}).filter(function(id,idx,arr){return arr.indexOf(id)===idx;});
var promises=cardIds.map(function(cardId){
return $http.get(API_BASE+'/cards/'+cardId).then(function(response){
return {id:cardId,data:response.data};
},function(){
return {id:cardId,data:null};
});
});
return $q.all(promises).then(function(results){
var cardMap={};
results.forEach(function(r){
if(r.data)cardMap[r.id]=r.data;
});
transactions.forEach(function(t){
if(cardMap[t.cardId]){
t.cardName=cardMap[t.cardId].cardName||'Unknown';
}
});
return transactions;
});
};
this.validateCardOwnership=function(cardId,userId){
return $http.get(API_BASE+'/cards/'+cardId+'/validate',{params:{userId:userId}}).then(function(response){
return response.data.valid||false;
},function(){
return false;
});
};
}]);
})();