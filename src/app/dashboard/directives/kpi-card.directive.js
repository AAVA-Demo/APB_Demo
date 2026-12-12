(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',function(){
return{
restrict:'E',scope:{title:'@',value:'@',format:'@'},template:'<div class="kpi-card"><h3>{{title}}</h3><div class="value">{{formattedValue}}</div></div>',link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.formattedValue='$'+(parseFloat(newVal)||0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
}else if(scope.format==='percent'){
scope.formattedValue=(parseFloat(newVal)||0).toFixed(1)+'%';
}else{
scope.formattedValue=newVal;
}
});
}
};
});
})();