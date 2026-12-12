(function(){
'use strict';
angular.module('cardManagement')
.service('CreditCardService',['$q','CardDataFactory','UserProfileFactory',function($q,CardDataFactory,UserProfileFactory){
var service=this;
service.getUserCards=function(){
return UserProfileFactory.getUserProfile()
.then(function(profile){
if(!profile||!profile.userId){
return $q.reject('Invalid user profile');
}
return CardDataFactory.getCards(profile.userId);
})
.then(function(response){
return response.cards||[];
});
};
}]);
})();