(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['$http','$q',function($http,$q){
var self=this;
self.getCardMetadata=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return{cardId:cardId,cardName:'Card '+cardId};
});
};
}]);
})();