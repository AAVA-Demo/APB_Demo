(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',onSelect:'&'},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
if(chart)chart.destroy();
chart=new Chart(ctx,{type:'pie',data:newData,options:{responsive:true,maintainAspectRatio:true,onClick:function(evt,item){
if(item.length>0){
var index=item[0].index;
var category=newData.labels[index];
if(scope.onSelect){
scope.onSelect({category:category});
}
}
}}});
}
});
}
};
}]);
})();