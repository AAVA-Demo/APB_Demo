(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{
data:'<',
chartType:'@',
onCategoryClick:'&'
},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.totalSpend;});
var colors=newData.map(function(d){return d.color;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:scope.chartType||'pie',
data:{
labels:labels,
datasets:[{
data:values,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
scope.$apply(function(){
scope.onCategoryClick({category:category});
});
}
}
}
});
}
});
}
};
}]);
})();