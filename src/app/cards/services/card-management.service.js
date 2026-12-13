(function(){
'use strict';
angular.module('multiCardModule').service('CardManagementService',CardManagementService);
CardManagementService.$inject=['$http','$q'];
function CardManagementService($http,$q){
var vm=this;
vm.getAllCards=function(){
return $http.get('/api/cards').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getCardById=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}
})();