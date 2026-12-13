(function(){
'use strict';
angular.module('creditCardApp')
.service('cardService',['$http','authService',function($http,authService){
var self=this;
self.getAllCards=function(userId){
return $http.get('/api/cards',{params:{userId:userId}}).then(function(response){
return response.data;
}).catch(function(error){
throw new Error('Failed to fetch cards: '+error.message);
});
};
self.getCardSpendAnalysis=function(cardId){
return $http.get('/api/cards/'+cardId+'/spend').then(function(response){
return response.data;
}).catch(function(error){
throw new Error('Failed to fetch card spend analysis: '+error.message);
});
};
}]);
})();