(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
vm.getUserCards=function(userId){
var deferred=$q.defer();
var token=AuthService.getToken();
if(!token){
deferred.reject('Not authenticated');
return deferred.promise;
}
$http({method:'GET',url:'/api/user/cards',params:{userId:userId},headers:{'Authorization':'Bearer '+token}}).then(function(response){
deferred.resolve(response.data.cardIds||[]);
},function(error){
if(error.status===404||error.status===500){
var mockCardIds=['card001','card002','card003','card004','card005'];
deferred.resolve(mockCardIds);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
}]);
})();