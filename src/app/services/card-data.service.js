(function(){
'use strict';
angular.module('creditCardApp')
.service('CardDataService',['$http','$q',function($http,$q){
const self=this;
self.getCardsBulk=function(cardIds){
const ids=cardIds.join(',');
return $http.get('/api/cards/bulk',{params:{ids:ids}}).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching bulk cards:',error);
return $q.reject(error);
});
};
self.getCardDetails=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching card details:',error);
return $q.reject(error);
});
};
self.getCardSpend=function(cardId){
return $http.get('/api/cards/'+cardId+'/spend').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching card spend:',error);
return $q.reject(error);
});
};
}]);
})();