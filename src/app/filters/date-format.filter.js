(function(){
'use strict';
angular.module('creditCardApp').filter('dateFormat',[function(){
return function(input,format){
if(!input)return'';
var date=new Date(input);
if(format==='short'){
return(date.getMonth()+1)+'/'+date.getDate()+'/'+date.getFullYear();
}
return date.toLocaleDateString();
};
}]);
})();