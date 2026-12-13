(function(){
'use strict';
angular.module('cardManagement').directive('cardDetails',function(){
return{
restrict:'E',
scope:{card:'='},
templateUrl:'src/app/modules/card-management/views/card-details.html',
link:function(scope){
scope.maskCardNumber=function(cardNumber){
if(!cardNumber||cardNumber.length<4)return '****-****-****-****';
const last4=cardNumber.slice(-4);
return '****-****-****-'+last4;
};
}
};
});
})();