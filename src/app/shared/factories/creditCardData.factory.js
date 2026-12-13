(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api/creditcards';
return{
getAllCards:function(){
return $http.get(API_BASE).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
getCardsByUserId:function(userId){
return $http.get(API_BASE+'?userId='+userId).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
getCardsByIds:function(cardIds){
const promises=cardIds.map(function(id){
return $http.get(API_BASE+'/'+id);
});
return $q.all(promises).then(function(responses){
return responses.map(function(r){return r.data;});
});
}
};
}]);
})();