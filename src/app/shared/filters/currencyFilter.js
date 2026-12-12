(function(){
'use strict';
angular.module('creditCardApp').filter('customCurrency',function(){
return function(input,symbol){
if(isNaN(input)||input===null||input===undefined)return input;
const sym=symbol||'$';
const formatted=input.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
return sym+formatted;
};
});
})();