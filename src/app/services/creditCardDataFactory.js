(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('cardCache');
const BASE_URL='/api/cards';
return{
fetchAllCards:function(){
const cached=cache.get('allCards');
if(cached)return $q.resolve(cached);
return $http.get(BASE_URL+'/summary').then(function(response){
cache.put('allCards',response.data,{maxAge:120000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
fetchCardsByIds:function(cardIds){
return $http.get(BASE_URL+'?ids='+cardIds.join(',')).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
fetchCardDetails:function(cardId){
return $http.get(BASE_URL+'/'+cardId).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
clearCache:function(){
cache.removeAll();
}
};
}]);
})();