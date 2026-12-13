(function(){
'use strict';
angular.module('creditCardApp')
.service('UserProfileService',['$http','$q',function($http,$q){
var vm=this;
var cachedProfile=null;
vm.getProfile=function(){
if(cachedProfile){
return $q.resolve(cachedProfile);
}
return $http.get('/api/user/profile').then(function(response){
cachedProfile=response.data;
return cachedProfile;
},function(error){
var mockProfile={userId:'user123',name:'John Doe',email:'john.doe@example.com',cardIds:['card001','card002','card003','card004','card005']};
cachedProfile=mockProfile;
return mockProfile;
});
};
}]);
})();