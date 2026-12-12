(function(){
'use strict';
angular.module('multiCard.module')
.factory('multiCardService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('multiCardCache');
return{
getAllCards:function(userId){
const cacheKey='cards_'+userId;
const cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
return $http.get('/api/cards',{params:{userId:userId}})
.then(function(response){
cache.put(cacheKey,response.data,300000);
return response.data;
})
.catch(function(){
return[];
});
},
switchCard:function(cardId,userId){
const cacheKey='cards_'+userId;
const cached=cache.get(cacheKey);
let card=null;
if(cached){
card=cached.find(function(c){return c.cardId===cardId;});
}
if(card){
return $q.resolve(card);
}
return $http.get('/api/cards/'+cardId)
.then(function(response){
return response.data;
})
.catch(function(){
return null;
});
},
getCardSpendAnalysis:function(cardId){
return $http.get('/api/cards/'+cardId+'/spend-analysis')
.then(function(response){
return response.data;
})
.catch(function(){
return{cardId:cardId,period:'',totalSpend:0,categoryBreakdown:[],transactionCount:0};
});
}
};
}]);
})();