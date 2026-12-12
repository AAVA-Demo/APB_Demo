(function(){
'use strict';
angular.module('creditCardApp').directive('ccCardDisplay',[function(){
return{
restrict:'E',
scope:{
card:'<'
},
templateUrl:'src/app/card-management/cc-card-display.html'
};
}]);
})();