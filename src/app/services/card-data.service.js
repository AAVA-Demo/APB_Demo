(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataService',['$http','$q','AuthenticationService',function($http,$q,AuthenticationService){
function fetchAllCards(){
var token=AuthenticationService.getToken();
return $http.get('/api/cards/summary',{headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
return{fetchAllCards:fetchAllCards};
}]);
})();